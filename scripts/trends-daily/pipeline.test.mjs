import test from 'node:test';
import assert from 'node:assert/strict';
import { findAiTells, findViolations, cleanHtml, getContext, validatePost } from './lib.mjs';
import { parseRss } from './fetch-trends.mjs';
import { generatePost, NoKeyError, assertRouterArenaRequest, MAX_OUTPUT_TOKENS } from './write-post.mjs';

const ctx = getContext();
const slug = [...ctx.existingSlugs][0];

test('stock phrases are style flags, not proof of authorship', () => {
  assert.ok(findAiTells("<p>Moreover, delve into your gaming journey.</p>").length >= 3);
  assert.deepEqual(findAiTells('<p>Start with the tutorial. Lower the resolution if the menus lag.</p>'), []);
});

test('quoted and unquoted URLs are checked and preserved', () => {
  for (const quote of ['"', "'", '']) {
    const html = `<a href=${quote}https://store.steampowered.com/search/?term=puzzle${quote}>Search Steam</a>`;
    assert.deepEqual(findViolations(html), []);
    assert.match(cleanHtml(html), /href="https:\/\/store\.steampowered\.com\/search\//);
    assert.ok(findViolations(`<a href=${quote}https://untrusted.invalid/path${quote}>No</a>`).length);
  }
});

test('internal links resolve; daily slugs are allowed as link targets', () => {
  assert.deepEqual(findViolations(`<a href="/blog/${slug}">Read</a>`), []);
  assert.ok(findViolations('<a href="/blog/nonexistent-daily-test">No</a>').length);
  assert.deepEqual(findViolations('<a href="/blog/new-daily">Read</a>', new Set(['new-daily'])), []);
});

test('unsafe URLs and attributes are rejected without throwing', () => {
  for (const html of [
    '<a href="javascript:alert(1)">No</a>',
    '<a href="//evil.invalid">No</a>',
    '<a href="https://[">No</a>',
    '<img src="https://untrusted.invalid/a.png">',
    '<img src="https://store.steampowered.com/a.png" onerror="alert(1)">',
    '<script>alert(1)</script>',
  ]) assert.ok(findViolations(html).length, html);
});

test('excess stock phrases cause validation feedback for automatic rewriting', () => {
  const errors = validatePost({ contentHtml: '<p>Moreover, delve into your gaming journey.</p>' });
  assert.ok(errors.some((e) => e.includes('stock phrases')));
});

test('RSS parses live feed shape without running a fetch on import', () => {
  const items = parseRss('<rss><item><title>Game update</title><ht:approx_traffic>500+</ht:approx_traffic><ht:news_item><ht:news_item_title>Update details</ht:news_item_title><ht:news_item_source>Example</ht:news_item_source></ht:news_item></item></rss>');
  assert.equal(items[0].title, 'Game update');
  assert.equal(items[0].news[0].source, 'Example');
});

test('provider-specific keys and automatic editing instructions (mocked HTTP)', async () => {
  const saved = { ...process.env };
  const originalFetch = globalThis.fetch;
  try {
    process.env.LLM_PROVIDER = 'openai';
    process.env.ANTHROPIC_API_KEY = 'test-anthropic';
    delete process.env.OPENAI_API_KEY;
    await assert.rejects(generatePost({title:'Puzzle setup'}, {slugs:[], tags:[]}), NoKeyError);
    process.env.OPENAI_API_KEY = 'test-openai';
    let request;
    globalThis.fetch = async (url, opts) => {
      request = {url, opts};
      return {ok:true, json:async () => ({choices:[{message:{content:JSON.stringify({title:'Puzzle setup', contentHtml:'<p>Start here.</p>', tags:['pc','puzzle']})}}]})};
    };
    const draft = {title:'Puzzle setup', contentHtml:'<p>Old draft</p>'};
    const output = await generatePost({title:'Puzzle setup'}, {slugs:[], tags:['pc','puzzle']}, ['Remove repetition'], draft);
    assert.equal(output.title, 'Puzzle setup');
    assert.equal(request.opts.headers.authorization, 'Bearer test-openai');
    const messages = JSON.parse(request.opts.body).messages;
    assert.match(messages[1].content, /AUTOMATIC EDITING PASS/);
    assert.match(messages[1].content, /Remove repetition/);
    assert.match(messages[0].content, /Never invent firsthand/);
    assert.ok(request.opts.signal);
  } finally {
    globalThis.fetch = originalFetch;
    for (const key of Object.keys(process.env)) if (!(key in saved)) delete process.env[key];
    Object.assign(process.env, saved);
  }
});

test('Arena is the default for draft and edit requests, without provider fallback', async () => {
  const names = ['LLM_PROVIDER', 'ARENA_API_KEY', 'ARENA_MODEL', 'OPENAI_API_KEY', 'ANTHROPIC_API_KEY'];
  const saved = Object.fromEntries(names.map((name) => [name, process.env[name]]));
  const originalFetch = globalThis.fetch;
  const requests = [];
  try {
    for (const name of names) delete process.env[name];
    process.env.OPENAI_API_KEY = 'test-other-provider';
    await assert.rejects(generatePost({title:'Setup'}, {slugs:[], tags:[]}), /Missing ARENA_API_KEY/);
    process.env.ARENA_API_KEY = 'test-arena-only';
    globalThis.fetch = async (url, opts) => {
      requests.push({url, opts});
      return {ok:true, json:async () => ({choices:[{message:{content:JSON.stringify({title:'Setup', contentHtml:'<p>Start here.</p>', tags:['pc','puzzle']})}}]})};
    };
    const ctx = {slugs:[], tags:['pc','puzzle']};
    const draft = await generatePost({title:'Setup'}, ctx);
    await generatePost({title:'Setup'}, ctx, [], draft);
    assert.equal(requests.length, 2);
    for (const {url, opts} of requests) {
      assert.equal(url, 'https://api.arena.ai/v1/chat/completions');
      assert.equal(opts.headers.authorization, 'Bearer test-arena-only');
      assert.equal(JSON.parse(opts.body).model, 'coding-router-preview');
    }
    assert.match(JSON.parse(requests[1].opts.body).messages[1].content, /AUTOMATIC EDITING PASS/);
    process.env.ARENA_MODEL = 'muse-ember-1.0';
    await assert.rejects(generatePost({title:'Setup'}, ctx), /Budget policy blocks/);
    assert.equal(requests.length, 2);
    delete process.env.ARENA_MODEL;
    assert.equal(JSON.parse(requests[0].opts.body).max_tokens, MAX_OUTPUT_TOKENS);
    globalThis.fetch = async () => ({ok:false, status:429});
    await assert.rejects(generatePost({title:'Setup'}, ctx), /Arena request failed \(HTTP 429\)/);
    await assert.rejects(generatePost({title:'Setup'}, ctx), /maximum 3 Arena requests/);
  } finally {
    globalThis.fetch = originalFetch;
    for (const name of names) {
      if (saved[name] === undefined) delete process.env[name];
      else process.env[name] = saved[name];
    }
  }
});

test('router-only policy rejects direct models and oversized prompts before HTTP', () => {
  assert.doesNotThrow(() => assertRouterArenaRequest('coding-router-preview', 'Short prompt'));
  for (const model of ['muse-ember-1.0', 'unknown-expensive-model']) {
    assert.throws(() => assertRouterArenaRequest(model, 'Short prompt'), /Budget policy blocks/);
  }
  assert.throws(() => assertRouterArenaRequest('coding-router-preview', 'x'.repeat(24001)), /prompt exceeds/);
  assert.equal(MAX_OUTPUT_TOKENS, 3500);
});
