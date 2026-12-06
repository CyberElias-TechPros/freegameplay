import test from 'node:test';
import assert from 'node:assert/strict';
import { findAiTells, findViolations, cleanHtml, getContext, validatePost } from './lib.mjs';
import { parseRss } from './fetch-trends.mjs';
import { generatePost, NoKeyError } from './write-post.mjs';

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
