// ─────────────────────────────────────────────────────────────────────────────
// Writing banks for the 500-post library.
// Tips are genre-grounded advice (true for the genre, framed for the game).
// FAQs rotate by rank so no two posts in the same genre read identically.
// No invented mechanics, prices, or dates. No banned wording.
// ─────────────────────────────────────────────────────────────────────────────

export const GENRE_TIPS = {
  fps: [
    ["Play one mode until it clicks", "Most new players lose because they sample every mode and master none. Pick the mode you enjoy most and play only that for your first ten sessions. You will learn the maps, the pacing and your own mistakes far faster than by hopping around."],
    ["Fix your sensitivity before anything else", "Lower sensitivity than you think you need, then leave it alone for a week. Consistency beats snappiness when you are learning. You can always raise it later once your aim is stable."],
    ["Learn one map properly", "Pick the most popular map and learn its callouts, angles and rotations. A player who knows one map cold beats a player who has skimmed ten. Every other map gets easier once you understand how map knowledge works."],
    ["Stop sprinting into gunfights", "Sprinting makes you loud, slow to aim and easy to spot. Walk the last few metres, check the angle, then commit. The players who win fights are usually the ones who were already aimed at the door."],
    ["Watch your own deaths", "After every death, ask one question: what did I not see? Was it a sound, a teammate callout, a position you never checked? Ten seconds of honest review per death teaches faster than any guide."],
    ["Use sound as information", "Footsteps, reloads and ability cues tell you where people are before you see them. Play with headphones, turn the music down, and learn the audio language of the game."],
  ],
  "battle-royale": [
    ["Land with a plan, not with the crowd", "Dropping into the hottest spot guarantees a fight you did not choose. Land one zone away, loot in peace, and rotate in with gear. You will survive longer and learn more from every match."],
    ["Take the first fight on your terms", "Do not fight the first team you see unless you have a clear advantage. Let them fight each other, third-party when they are weak, and keep moving."],
    ["Master one weapon class first", "Pick the weapon you hit with most often and build your loadout around it. Versatility comes later. A player with one mastered weapon beats a player with five half-learned ones."],
    ["Rotate early, every time", "The circle does not care about your loot. Start moving when the next zone is announced, not when it closes. Most late-game deaths are rotation deaths."],
    ["Use cover like it matters, because it does", "Never fight in the open. Break line of sight between every shot, reposition after every engagement, and treat every rock and wall as a teammate."],
    ["Learn to disengage", "Not every fight is worth taking. If you are hurt, outnumbered or out of position, run. A player who lives to fight the next circle beats a hero who dies gloriously."],
  ],
  moba: [
    ["Learn two roles, not ten heroes", "Pick two roles and two heroes per role. You will learn the lane, the timings and the matchups far faster than by sampling the whole roster."],
    ["Last-hit first, everything else second", "Gold wins MOBAs. Practice last-hitting in every game until it is automatic. A 20-gold-per-minute gap is a full item by mid-game."],
    ["Ward for your team, not for yourself", "Vision wins games. Place wards where the enemy must walk, not where you want to look. A ward that shows a rotation is worth more than a ward that shows your own lane."],
    ["Ping before you act", "A ping that arrives before the play is worth three that arrive after. Call your intentions early and your team can play around them."],
    ["Die less, win more", "Most low-rank games are lost to unnecessary deaths, not brilliant enemy plays. If you are unsure, farm. The enemy will usually give you free kills if you wait."],
    ["Play for objectives, not kills", "Kills feel good. Towers, dragons and barons win games. If you have a choice between a kill and an objective, take the objective."],
  ],
  rpg: [
    ["Follow the main quest first, then explore", "Main quests unlock systems, companions and regions. Finish the opening act before you chase every side quest, or you will outlevel the story and lose the thread."],
    ["Build for one damage type early", "Spreading points across everything leaves you weak at everything. Pick a damage type or playstyle and commit until the mid-game, then broaden."],
    ["Save before you choose", "Dialogue choices, faction decisions and romance flags are often permanent. Save before the big ones. You can always reload and see the other side."],
    ["Sell what you do not use, every town", "Gold is freedom in RPGs. Sell every item you have not equipped in the last two hours. You will fund the gear that actually matters."],
    ["Read the lore, skip the grind", "Story-rich RPGs reward reading. If a side quest is a fetch or a kill-ten-rats, skim it. If it has characters and choices, slow down."],
    ["Respect the difficulty curve", "If you are dying repeatedly, you are probably underleveled or undergeared. Go back, level up, and return. Pride is not a strategy."],
  ],
  mmorpg: [
    ["Finish the tutorial, then pick a main", "Every MMO teaches you its systems in the first hours. Finish the tutorial zone before you judge the game, and pick one main to level. Alts are for later."],
    ["Join a guild in week one", "Guilds are the social core of MMOs. Dungeons, raids, crafting and world bosses all get easier with people. Find an active guild early."],
    ["Do not buy power you can earn", "Boosts and gear skips are expensive and often regretted. Play the game once properly and you will understand what you are buying later."],
    ["Learn your rotation before endgame", "Practice your class rotation on dummies and easy content until it is muscle memory. Endgame assumes you already know your buttons."],
    ["Check the auction house before you craft", "Player economies are wild. Sometimes buying the finished item is cheaper than gathering the materials. Always check the market first."],
    ["Set a weekly routine", "Dailies, weeklies and world bosses are designed as a routine. Pick a few you enjoy and do them consistently. Consistency beats marathon sessions."],
  ],
  card: [
    ["Play for tempo, not for cards", "The player who controls the board usually wins, even with a weaker deck. Trade efficiently, keep the board clear, and let your opponent run out of answers."],
    ["Learn one deck properly", "Pick one deck and play it for fifty games. You will learn its matchups, its mulligans and its win conditions far better than by switching decks."],
    ["Save your removal for the right target", "The best removal spell is wasted on the wrong target. Ask: what is the worst thing my opponent could play next? Save your answer for that."],
    ["Count cards, not just life", "Track what has been played and what is left. Knowing what your opponent cannot draw is as valuable as knowing what they can."],
    ["Mulligan for the matchup", "Keep hands that fit the game you expect, not the game you want. A slow hand against aggro is a loss before turn one."],
    ["Do not overextend", "Playing your whole hand into a board clear is a classic mistake. Keep one threat in hand and rebuild after the wipe."],
  ],
  survival: [
    ["Secure food, water and shelter first", "Every survival game has the same first hour: food, water, shelter, light. Get those four before you explore. A dead explorer helps no one."],
    ["Build before you need to", "The first night always arrives faster than you think. Build a basic shelter in daylight, not in the dark with monsters outside."],
    ["Learn one biome or area first", "Master one area before you roam. You will learn its resources, threats and shortcuts, and you will survive longer for it."],
    ["Carry more than you think you need", "Extra food, extra bandages, extra ammo. The weight is worth the insurance. Most survival deaths happen on the way back, not at the destination."],
    ["Mark your base and your routes", "Use landmarks, maps or markers. Getting lost with a full inventory is how good runs end."],
    ["Play with friends if you can", "Survival games are built for co-op. A second pair of eyes, a second pair of hands and a second life are worth more than any gear."],
  ],
  "open-world": [
    ["Do not chase every marker", "Open worlds are full of filler. Follow the story, do the quests that interest you, and ignore the rest. Completionism is a trap."],
    ["Upgrade travel before exploration", "Fast travel, mounts and maps multiply your time. Unlock movement early and the world opens up."],
    ["Learn one combat style and commit", "Open-world combat rewards mastery of one style. Pick your weapon or approach and refine it before adding more."],
    ["Loot what you use", "Pick up what matches your build and leave the rest. A full inventory of gear you will never equip is just clutter."],
    ["Return to hubs to sell and restock", "Make regular trips back to sell, craft and restock. A well-supplied player beats a well-geared player running on empty."],
    ["Explore on foot, travel fast", "Walk the world to find secrets, then fast-travel to revisit them. The best discoveries are off the main path."],
  ],
  strategy: [
    ["Expand early, defend smart", "Strategy games reward early expansion. Take the good ground first, then defend it with the smallest force that works."],
    ["Scout before you commit", "Information wins strategy games. Scout the enemy before you build your army, or you will build the wrong answer to the wrong problem."],
    ["Build an economy, not just an army", "Armies win battles. Economies win wars. Invest in income early and you can afford the army you actually need."],
    ["Counter what they have, not what you like", "Build the answer to their units, not your favourite units. The best army is the one that beats theirs."],
    ["Attack from two directions", "A single attack can be defended. Two simultaneous attacks cannot. Split your force and force them to choose."],
    ["Do not turtle forever", "Turtling feels safe and loses slowly. Apply pressure, expand, and force the enemy to react."],
  ],
  simulation: [
    ["Start small, then scale", "Every sim rewards patience. Start with a small, working setup, make it profitable, then expand. Big starts collapse."],
    ["Learn the core loop first", "Each sim has one loop that matters. Master that loop before you add DLC systems, mods or advanced features."],
    ["Automate the boring parts", "Once you know the loop, automate the repetitive work. Good automation is the difference between a chore and a joy."],
    ["Save before you experiment", "Sims let you experiment. Save before big changes so you can undo a bad idea without losing hours."],
    ["Watch your numbers", "Profit, upkeep, happiness — whatever the sim tracks, watch it. The numbers tell you what to fix before it breaks."],
    ["Take breaks between sessions", "Sims are absorbing. Short sessions with clear goals beat marathon sessions that blur together."],
  ],
  racing: [
    ["Brake earlier than you think", "Most racing crashes happen because you braked too late. Brake earlier, hit the apex, and accelerate smoothly. Speed comes from smoothness."],
    ["Learn one track properly", "Pick one track and learn its braking points, lines and corners. A mastered track is worth more than ten skimmed ones."],
    ["Follow the racing line, then leave it", "The ideal line teaches you the track. Once you know it, experiment with wider and tighter lines to find speed."],
    ["Do not fight every corner", "A dive-bomb that costs you three positions is not a pass. Set up the overtake, be patient, and take the position cleanly."],
    ["Practice in time trial", "Time trial is where you learn. No pressure, no traffic, just you and the track. Ten laps of practice beats ten races of frustration."],
    ["Tune one thing at a time", "Change one setting, test it, keep it or revert it. Changing everything at once teaches you nothing."],
  ],
  sports: [
    ["Learn the basics before the tricks", "Every sports game rewards fundamentals. Master passing, positioning and timing before you chase skill moves."],
    ["Play one formation until it clicks", "Pick a formation that fits your style and play it for twenty games. You will learn its strengths and weaknesses properly."],
    ["Watch the minimap, not just the ball", "The minimap shows the whole game. Check it constantly to see space, runs and defensive shape."],
    ["Defend with patience", "Most goals are conceded because a defender lunged. Stay goalside, jockey, and let the attacker make the mistake."],
    ["Learn one set piece", "Corners, free kicks and penalties are free goals if you practice them. Master one and you will score more."],
    ["Play the career mode slowly", "Sports career modes reward patience. Build your team gradually instead of buying every star at once."],
  ],
  fighting: [
    ["Learn one character properly", "Pick one character and learn its normals, specials and combos. Depth beats breadth in every fighter."],
    ["Block first, then punish", "New players mash. Good players block. Learn to block, then learn to punish the gaps you find."],
    ["Practice combos in training mode", "Spend ten minutes in training mode before every session. Muscle memory is built in practice, not in matches."],
    ["Learn your anti-air", "Jump-ins are free damage until you learn to stop them. Master one anti-air and you will win more neutral."],
    ["Watch your own replays", "Replays show you patterns you cannot see in the moment. Watch one loss and find one habit to fix."],
    ["Play the player, not just the character", "Every opponent has habits. Learn them mid-match and adapt. The best players win by reading, not by execution alone."],
  ],
  horror: [
    ["Use light sparingly", "Light is safety and also a beacon. Use it when you need it, not constantly. Darkness is a resource."],
    ["Listen before you look", "Horror games tell you where danger is through sound. Stop, listen, then move."],
    ["Do not run unless you must", "Running makes noise and drains stamina. Walk when you can, run when you must."],
    ["Conserve what you find", "Ammo, batteries and medkits are limited for a reason. Use them when they matter, not when you are nervous."],
    ["Explore thoroughly, backtrack often", "Horror games hide resources in the places you have already been. Backtrack with fresh eyes."],
    ["Play with headphones, in the dark", "Horror is designed for headphones and darkness. Give it the conditions it was built for."],
  ],
  platformer: [
    ["Learn the jump before the level", "Every platformer has one jump that matters. Master it in a safe area before you attempt the hard rooms."],
    ["Short hops are a skill", "Most platformer deaths come from jumping too far. Learn to tap for short hops and hold for long ones."],
    ["Look before you leap", "Stop at every edge and look at the landing. The level shows you where to go if you give it a second."],
    ["Die to learn, not to rage", "Every death teaches a route. Ask what you did wrong, adjust one thing, and try again."],
    ["Use checkpoints, do not fight them", "If a checkpoint is close, use it. Pride is not worth the extra difficulty."],
    ["Master one mechanic at a time", "Platformers introduce mechanics gradually. Learn each one before the next arrives."],
  ],
  puzzle: [
    ["Look for the pattern, not the answer", "Puzzles reward pattern recognition. Step back and ask what the game is teaching you, not just what the solution is."],
    ["Try the obvious first", "The first solution is usually the intended one. Do not overthink the opening moves."],
    ["Reset and restart clean", "If you are stuck, reset. A clean board teaches more than a messy one you have been poking at for an hour."],
    ["Think in pairs", "Most puzzles work in pairs: two tiles, two words, two moves. Look for the pair and the solution follows."],
    ["Use hints last", "Hints spoil the satisfaction. Struggle for a while, then peek at the smallest hint that unblocks you."],
    ["Play daily, not in marathons", "Puzzle games are built for short daily sessions. One good session beats five tired ones."],
  ],
  "browser": [
    ["Use the official site, not a clone", "Browser games have dozens of clones and copycats. Always play on the official domain. Clones often carry ads, malware or broken controls."],
    ["Bookmark the official page", "Once you find the official site, bookmark it. Next time you search, go straight there instead of risking a fake result."],
    ["Clear your cache if it breaks", "Browser games sometimes glitch. A hard refresh (Ctrl+Shift+R) fixes most issues without reinstalling anything."],
    ["Play in a modern browser", "Chrome, Firefox, Edge and Safari all run browser games well. Keep your browser updated for the best performance."],
    ["Use keyboard where it helps", "Many browser games are built for keyboard. If the game supports it, keyboard beats mouse for speed and precision."],
    ["Take breaks, play daily", "Browser games are perfect for short sessions. A few minutes a day beats an hour of grinding."],
  ],
  oss: [
    ["Get it from the official site only", "Open-source games are free from their official sites and repositories. Never get them from random download sites. The official build is the safe build."],
    ["Read the quickstart, skip the manual", "Every open-source game has a quickstart or getting-started page. Read that first. The full manual can wait."],
    ["Join the community early", "Forums, Discord servers and wikis are where open-source games live. Ask questions early and you will learn faster."],
    ["Start with the default settings", "Open-source games often have deep settings. Start with defaults and change one thing at a time."],
    ["Contribute if you can", "Code, art, translations, bug reports — every contribution helps. Even a good bug report is a contribution."],
    ["Keep it updated", "Open-source games update often. Check the official site for new versions and changelogs."],
  ],
  mobile: [
    ["Play in short sessions", "Mobile games are built for short sessions. A few minutes at a time beats an hour of grinding."],
    ["Ignore the pop-ups", "Mobile games push store pop-ups constantly. Close them, play free, and do not spend on day one."],
    ["Turn off notifications you do not need", "Mobile games use notifications to pull you back. Turn off the ones that do not serve you."],
    ["Save your battery, not just your progress", "Lower graphics and turn off background data if your phone struggles. The game is still fun on lower settings."],
    ["Do not pay to skip the learning", "Boosts and skips feel good and teach nothing. Play the game once properly first."],
    ["Check storage before you install", "Mobile games are large. Free up space before you install, not after it fails."],
  ],
  "hero-shooter": [
    ["Learn one hero, then one more", "Hero shooters have deep rosters. Master one hero before you sample the rest."],
    ["Play your role", "Tank, DPS, support — every role matters. Play the role you picked and your team will play theirs."],
    ["Group up, do not trickle", "Fighting one-by-one loses games. Wait for your team, group up, and fight together."],
    ["Use abilities on cooldown, not on sight", "Abilities win fights when they are ready. Use them when they matter, not the moment you see an enemy."],
    ["Watch the kill feed, not just your screen", "The kill feed tells you the state of the fight. Use it to decide whether to push or retreat."],
    ["Learn one map at a time", "Map knowledge wins hero shooters. Learn one map's sightlines and rotations before moving on."],
  ],
  "action-rpg": [
    ["Build for one damage type", "Action RPGs reward focus. Pick a damage type and build around it until the mid-game."],
    ["Dodge, then hit", "Survival beats damage. Dodge the attack, then punish. A dead player deals no damage."],
    ["Upgrade what you use", "Put resources into the gear and skills you actually use. Spread resources are wasted resources."],
    ["Learn the boss patterns", "Bosses telegraph. Watch the wind-up, dodge, then hit. Every boss is a pattern to learn."],
    ["Keep your gear current", "Outdated gear makes everything harder. Upgrade regularly, even if the new piece is only slightly better."],
    ["Play with friends if you can", "Co-op action RPGs are built for groups. A full party is faster, safer and more fun."],
  ],
  "tactics": [
    ["Position before you act", "Tactics games are won by position. Move into good cover and good angles before you fire."],
    ["Focus fire", "Shoot one target with your whole squad instead of spreading shots. Dead enemies deal no damage."],
    ["Overwatch is free damage", "Set overwatch on turns you do not need to move. Free shots win fights."],
    ["Save before the mission", "Tactics games punish mistakes. Save before every mission so you can retry without losing hours."],
    ["Learn one squad composition", "Pick a composition that fits your style and refine it. Versatility comes later."],
    ["Use the environment", "High ground, cover and flanking routes matter more than raw stats. Play the map, not just the enemy."],
  ],
  "auto-battler": [
    ["Learn one comp, then counter it", "Auto battlers reward mastery of one composition. Learn it deeply, then learn what beats it."],
    ["Economy is everything", "Do not spend gold you need. Interest and streaks win games. Greed early is poverty late."],
    ["Position for the matchup", "Placement wins fights. Position for the enemy you expect, not the one you hope for."],
    ["Do not chase three-stars", "A stable two-star board beats a greedy three-star chase. Play for stability."],
    ["Scout every round", "Check enemy boards constantly. The best comp is the one nobody else is playing."],
    ["Level at the right time", "Timing your level-up matters. Level when it gives you an immediate advantage, not on a schedule."],
  ],
  "visual-novel": [
    ["Read at your pace", "Visual novels are stories. Read slowly, save often, and let the characters breathe."],
    ["Save before choices", "Choices matter. Save before every big decision so you can see the other branches."],
    ["Play the routes in order", "If the game has routes, play them in the intended order. Later routes assume earlier ones."],
    ["Use the backlog", "The backlog is your memory. Check it when you forget what was said."],
    ["Skip what you have seen", "Once you have seen a scene, skip it on replays. The game expects you to."],
    ["Let the story surprise you", "Do not look up spoilers. The best visual novels are best experienced blind."],
  ],
  rhythm: [
    ["Play with sound on, visuals off", "Rhythm games are audio games. Turn the music up and let your ears lead."],
    ["Start slow, then speed up", "Lower speeds teach timing. Speed up only when you hit every note."],
    ["Tap, do not mash", "Clean taps beat frantic mashing. Precision is the skill."],
    ["Learn one song at a time", "Master one song before you move on. You will learn the patterns faster."],
    ["Use headphones", "Rhythm games need clear audio. Headphones are not optional."],
    ["Practice the hard parts", "Loop the sections you miss. The hard part is the lesson."],
  ],
  "co-op": [
    ["Communicate early and often", "Co-op games reward talk. Call out enemies, plans and mistakes as they happen."],
    ["Play your role", "Every co-op game has roles. Play yours and let your teammates play theirs."],
    ["Stay together", "Splitting up is how co-op runs die. Stay within support range."],
    ["Revive quickly, then reposition", "A fast revive followed by a reposition beats a slow revive in the open."],
    ["Learn one mission, then expand", "Master one mission before you try the rest. You will learn the systems faster."],
    ["Do not blame, do teach", "Co-op is better with patience. A kind word teaches more than a complaint."],
  ],
  "sandbox": [
    ["Set your own goals", "Sandbox games have no finish line. Set a goal — a base, a build, a world — and work toward it."],
    ["Start small, then expand", "Build a small base first, then expand. Big starts collapse."],
    ["Learn the building basics", "Master the core building tools before you attempt mega-builds."],
    ["Explore gradually", "Sandbox worlds are huge. Explore one area at a time and build out from there."],
    ["Use the wiki", "Sandbox games have deep systems. The wiki is your friend."],
    ["Play with friends", "Sandboxes are better shared. A second builder doubles the fun."],
  ],
  "party": [
    ["Play to have fun, not to win", "Party games are social. The goal is laughter, not victory."],
    ["Learn the rules fast", "Party games have simple rules. Learn them in one round and enjoy the rest."],
    ["Do not take it personally", "Party games involve betrayal and chaos. It is all in fun."],
    ["Play with the right group", "Party games need the right people. A good group makes any party game great."],
    ["Keep rounds short", "Short rounds keep the energy up. Do not let one game drag."],
    ["Try every mode", "Party games have many modes. Sample them all and find your favourite."],
  ],
  "extraction": [
    ["Gear up for the raid, not for the war", "Extraction games punish over-gearing. Bring what you need, not everything you own."],
    ["Learn one map", "Extraction maps are complex. Learn one map's extracts, loot and rotations before moving on."],
    ["Sound is survival", "Footsteps and gunshots tell you where people are. Play with headphones and listen."],
    ["Do not fight every contact", "Not every fight is worth taking. Third-party, reposition, or extract."],
    ["Extract early when you are ahead", "A successful extract beats a greedy death. If you have good loot, leave."],
    ["Play with a team you trust", "Extraction is better with communication. Play with people you can rely on."],
  ],
  "default": [
    ["Start with the tutorial", "Every game teaches you its systems in the opening. Play the tutorial properly before you judge the game."],
    ["Learn one thing at a time", "Games have many systems. Master one before you add the next."],
    ["Save often", "Save before big decisions and hard fights. You can always reload and try again."],
    ["Play in short sessions", "Short, focused sessions teach faster than long, tired ones."],
    ["Ask the community", "Forums and wikis are full of answers. Ask early and you will learn faster."],
    ["Have fun first", "Games are for enjoyment. If you are not having fun, try a different mode, a different game, or take a break."],
  ],
};

export function tipsFor(genre, rank) {
  const key = Object.keys(GENRE_TIPS).find((k) => genre.toLowerCase().includes(k)) ?? "default";
  const bank = GENRE_TIPS[key] ?? GENRE_TIPS.default;
  // Rotate by rank so adjacent posts in the same genre differ
  const start = rank % bank.length;
  const picked = [...bank.slice(start), ...bank.slice(0, start)].slice(0, 6);
  return picked;
}

export const FAQ_BANKS = {
  f2p: [
    ["Is it really free to play?", "Yes. The core game is free to play from the official source with no purchase required. Optional purchases exist, but nothing that wins matches or locks content is sold."],
    ["Do I need an account?", "Yes. You will need a free account on the official site or store to play. The account is free and takes a minute to create."],
    ["Can I play with friends for free?", "Yes. Multiplayer is free for everyone. Invite friends from the official client and play together without anyone paying."],
    ["What should I avoid?", "Avoid unofficial download sites, modded clients and account sellers. They are unsafe and often illegal. Always get the game from the official source."],
  ],
  paid: [
    ["Is there a free version?", "There is no free version of the full game. The free route is a demo, trial, free weekend or free sibling game — check the official page for current offers."],
    ["Is there a demo or trial?", "Check the official store page. Many paid games offer a demo, a free trial or a free weekend. If one is available, it will be listed on the official page."],
    ["When should I buy it?", "Wait for a sale. Paid games go on sale often on Steam, PlayStation Store and Xbox. Buying from the official store during a sale is the smartest route."],
    ["What should I avoid?", "Avoid grey-market key sites, unofficial download sites and account sellers. Buy from the official store only."],
  ],
  browser: [
    ["Do I need to download anything?", "No. Browser games run in your browser with no download and no install. Just open the official page and play."],
    ["Is it really free?", "Yes. The official browser version is free to play. Some sites show ads, but the game itself costs nothing."],
    ["Which browser should I use?", "Any modern browser works: Chrome, Firefox, Edge or Safari. Keep it updated for the best performance."],
    ["What should I avoid?", "Avoid clone sites with similar names. Always play on the official domain. Clones often carry malware or broken controls."],
  ],
  oss: [
    ["Is it really free?", "Yes. Open-source games are free forever from their official sites. No purchase, no subscription, no paywall."],
    ["Do I need to compile it?", "Usually not. Official sites provide ready-to-play builds for PC, Mac and Linux. Compiling from source is optional."],
    ["Is it safe?", "Yes, when you get it from the official site. Open-source code can be inspected by anyone, which makes it safer than closed software."],
    ["Can I play with friends?", "Many open-source games include multiplayer. Check the official site for multiplayer and community servers."],
  ],
};

export function faqsFor(model, rank, n = 8) {
  const bank = FAQ_BANKS[model] ?? FAQ_BANKS.f2p;
  const start = (rank * 5 + 2) % bank.length;
  return [...bank.slice(start), ...bank.slice(0, start)].slice(0, Math.min(n, bank.length));
}

// ── Roundup themes: topic keywords → DB tags + explicit overrides ──
export const ROUNDUP_THEMES = [
  { match: ["best free pc games"], tags: ["pc"], explicit: ["Counter-Strike 2","Dota 2","Warframe","Team Fortress 2","Path of Exile","Lost Ark","Guild Wars 2","THE FINALS","Delta Force","Bongo Cat","HoloCure","0 A.D."] },
  { match: ["free-to-play games on steam"], tags: ["steam"], explicit: ["Counter-Strike 2","Dota 2","Team Fortress 2","Warframe","Path of Exile","Lost Ark","Bongo Cat","HoloCure","THE FINALS","Delta Force","Brawlhalla","War Thunder"] },
  { match: ["best free browser games"], tags: ["browser"], explicit: ["Wordle","NYT Connections","Snake Game","Slither.io","Agar.io","Krunker","Shell Shockers","Skribbl.io","Cookie Clicker","2048","Tetris (free browser versions)","Little Alchemy 2"] },
  { match: ["like minecraft"], tags: ["sandbox"], explicit: ["Luanti (Minetest)","Bloxd.io","Trove","Terraria","Roblox","Unturned","Crossout","Core Keeper","Luanti (Minetest)","Terraria"] },
  { match: ["like gta"], tags: ["open-world"], explicit: ["Call of Duty: Warzone","Fortnite","Roblox","Luanti (Minetest)","Trove","Genshin Impact","Tower of Fantasy","Infinity Nikki","Wuthering Waves","Call of Duty: Warzone"] },
  { match: ["like roblox"], tags: ["sandbox"], explicit: ["Fortnite Creative / UEFN Islands","Bloxd.io","Luanti (Minetest)","Trove","Fall Guys","Stumble Guys","Fortnite","Roblox","Bloxd.io","Luanti (Minetest)"] },
  { match: ["like fortnite"], tags: ["battle-royale"], explicit: ["Apex Legends","Call of Duty: Warzone","PUBG: Battlegrounds","Naraka: Bladepoint","Battlefield 6 REDSEC","Free Fire","PUBG Mobile","Call of Duty: Mobile","Fortnite","Apex Legends"] },
  { match: ["like among us"], tags: ["party"], explicit: ["Among Us (mobile)","Town of Salem (free)","Fall Guys","Stumble Guys","Gartic Phone","Skribbl.io","Gartic.io","Among Us (mobile)","Fall Guys","Stumble Guys"] },
  { match: ["like genshin"], tags: ["rpg"], explicit: ["Honkai: Star Rail","Zenless Zone Zero","Wuthering Waves","Tower of Fantasy","Infinity Nikki","Honkai Impact 3rd","Arknights: Endfield","Genshin Impact","Honkai: Star Rail","Zenless Zone Zero"] },
  { match: ["like stardew"], tags: ["farming"], explicit: ["Township","Hay Day","Animal Crossing: New Horizons","Stardew Valley","Farming Simulator 25","Township","Hay Day","Stardew Valley","Animal Crossing: New Horizons","Farming Simulator 25"] },
  { match: ["like elden ring"], tags: ["rpg"], explicit: ["Path of Exile","Path of Exile 2","Diablo Immortal","Torchlight Infinite","Last Epoch (demo/free trial)","Grim Dawn (demo)","Path of Exile","Diablo Immortal","Torchlight Infinite","Path of Exile 2"] },
  { match: ["like call of duty"], tags: ["fps"], explicit: ["Delta Force","THE FINALS","Counter-Strike 2","Valorant","Enlisted","Halo Infinite Multiplayer","Delta Force","THE FINALS","Counter-Strike 2","Valorant"] },
  { match: ["like valorant"], tags: ["fps"], explicit: ["Counter-Strike 2","Apex Legends","Overwatch 2","THE FINALS","Delta Force","Counter-Strike 2","Valorant","Apex Legends","Overwatch 2","THE FINALS"] },
  { match: ["like pokemon"], tags: ["mobile"], explicit: ["Pokemon GO","Pokemon TCG Pocket","Pokemon Unite","Pikmin Bloom","Monster Hunter Now","Pokemon GO","Pokemon TCG Pocket","Pokemon Unite","Pikmin Bloom","Monster Hunter Now"] },
  { match: ["like the sims"], tags: ["simulation"], explicit: ["The Sims 4 (free base game)","Township","Hay Day","Stardew Valley","Animal Crossing: New Horizons","The Sims 4 (free base game)","Township","Hay Day","Stardew Valley","Animal Crossing: New Horizons"] },
  { match: ["open-source games"], tags: ["oss"], explicit: ["0 A.D.","OpenTTD","Mindustry","Luanti (Minetest)","SuperTuxKart","The Battle for Wesnoth","Veloren","Cataclysm: Dark Days Ahead","Beyond All Reason","OpenRA","Endless Sky","Freeciv"] },
  { match: ["free mmorpgs"], tags: ["mmorpg"], explicit: ["Lost Ark","Guild Wars 2","Albion Online","EVE Online","Throne and Liberty","Black Desert Online","RuneScape","Old School RuneScape","Lost Ark","Guild Wars 2"] },
  { match: ["free fps games"], tags: ["fps"], explicit: ["Counter-Strike 2","Valorant","Team Fortress 2","Delta Force","THE FINALS","Enlisted","Halo Infinite Multiplayer","Xonotic","OpenArena","Red Eclipse","Counter-Strike 2","Valorant"] },
  { match: ["free battle royale"], tags: ["battle-royale"], explicit: ["Fortnite","Apex Legends","Call of Duty: Warzone","PUBG: Battlegrounds","Naraka: Bladepoint","Battlefield 6 REDSEC","Free Fire","PUBG Mobile","Call of Duty: Mobile","Zombs Royale","Fortnite","Apex Legends"] },
  { match: ["free rpgs"], tags: ["rpg"], explicit: ["Warframe","Path of Exile","Path of Exile 2","Genshin Impact","Honkai: Star Rail","Zenless Zone Zero","Wuthering Waves","Tower of Fantasy","Infinity Nikki","Diablo Immortal","Warframe","Path of Exile"] },
  { match: ["free strategy"], tags: ["strategy"], explicit: ["0 A.D.","OpenTTD","Beyond All Reason","OpenRA","Warzone 2100","Widelands","Freeciv","Unciv","The Battle for Wesnoth","Mindustry","0 A.D.","OpenTTD"] },
  { match: ["low-end pcs"], tags: ["low-spec"], explicit: ["Bongo Cat","HoloCure","Cookie Clicker","Universal Paperclips","Snake Game","2048","Minesweeper","0 A.D.","OpenTTD","Mindustry","Bongo Cat","HoloCure"] },
  { match: ["free offline"], tags: ["offline"], explicit: ["Bongo Cat","HoloCure","Cookie Clicker","Universal Paperclips","Snake Game","2048","Minesweeper","0 A.D.","OpenTTD","Mindustry","Bongo Cat","HoloCure"] },
  { match: ["free co-op"], tags: ["co-op"], explicit: ["Warframe","Dauntless","Destiny 2","Lost Ark","Unturned","The First Descendant","Warframe","Dauntless","Destiny 2","Lost Ark","Unturned","The First Descendant"] },
  { match: ["free games on ps5"], tags: ["ps5"], explicit: ["Fortnite","Apex Legends","Call of Duty: Warzone","Warframe","Destiny 2","Rocket League","Fall Guys","Brawlhalla","Marvel Rivals","THE FINALS","Fortnite","Apex Legends"] },
  { match: ["free xbox"], tags: ["xbox"], explicit: ["Fortnite","Apex Legends","Call of Duty: Warzone","Warframe","Destiny 2","Rocket League","Fall Guys","Brawlhalla","Marvel Rivals","THE FINALS","Fortnite","Apex Legends"] },
  { match: ["free nintendo switch"], tags: ["switch"], explicit: ["Fortnite","Apex Legends","Rocket League","Fall Guys","Brawlhalla","Overwatch 2","Pokemon Unite","Fall Guys","Fortnite","Rocket League","Brawlhalla","Apex Legends"] },
  { match: ["free android"], tags: ["android"], explicit: ["Brawl Stars","Clash Royale","Clash of Clans","PUBG Mobile","Call of Duty: Mobile","Mobile Legends: Bang Bang","Honor of Kings","Pokemon GO","Candy Crush Saga","Subway Surfers","Brawl Stars","Clash Royale"] },
  { match: ["free iphone"], tags: ["ios"], explicit: ["Brawl Stars","Clash Royale","Clash of Clans","PUBG Mobile","Call of Duty: Mobile","Mobile Legends: Bang Bang","Honor of Kings","Pokemon GO","Candy Crush Saga","Subway Surfers","Brawl Stars","Clash Royale"] },
  { match: ["free racing"], tags: ["racing"], explicit: ["Trackmania (free starter)","Asphalt Legends Unite","Rocket League","SuperTuxKart","Polytrack","Slope","Moto X3M","Drift Hunters","Trackmania (free starter)","Asphalt Legends Unite","Rocket League","SuperTuxKart"] },
  { match: ["free horror"], tags: ["horror"], explicit: ["Lethal Company","Phasmophobia","R.E.P.O.","Dead by Daylight","Lethal Company","Phasmophobia","R.E.P.O.","Dead by Daylight","Lethal Company","Phasmophobia"] },
  { match: ["free puzzle"], tags: ["puzzle"], explicit: ["Wordle","NYT Connections","NYT Strands","Waffle Game","Sudoku","Minesweeper","2048","Little Alchemy 2","Tetris (free browser versions)","Mahjong Solitaire","Wordle","NYT Connections"] },
  { match: ["free simulation"], tags: ["simulation"], explicit: ["OpenTTD","Mindustry","OpenRCT2","The Sims 4 (free base game)","Township","Hay Day","OpenTTD","Mindustry","OpenRCT2","The Sims 4 (free base game)","Township","Hay Day"] },
  { match: ["free survival"], tags: ["survival"], explicit: ["Unturned","Rust","7 Days to Die","DayZ","Project Zomboid","Unturned","Rust","7 Days to Die","DayZ","Project Zomboid","Unturned","Rust"] },
  { match: ["free sandbox"], tags: ["sandbox"], explicit: ["Roblox","Minecraft","Luanti (Minetest)","Bloxd.io","Trove","Terraria","Roblox","Minecraft","Luanti (Minetest)","Bloxd.io","Trove","Terraria"] },
  { match: ["free card"], tags: ["card"], explicit: ["Hearthstone","Legends of Runeterra","Marvel Snap","Yu-Gi-Oh! Master Duel","Magic: The Gathering Arena","Pokemon TCG Pocket","Hearthstone","Legends of Runeterra","Marvel Snap","Yu-Gi-Oh! Master Duel","Magic: The Gathering Arena","Pokemon TCG Pocket"] },
  { match: ["free fighting"], tags: ["fighting"], explicit: ["Brawlhalla","Skullgirls Mobile","Marvel Contest of Champions","Mortal Kombat Mobile","Brawlhalla","Skullgirls Mobile","Marvel Contest of Champions","Mortal Kombat Mobile","Brawlhalla","Skullgirls Mobile"] },
  { match: ["free sports"], tags: ["sports"], explicit: ["eFootball","EA Sports FC Mobile","Rocket League","Retro Bowl","eFootball","EA Sports FC Mobile","Rocket League","Retro Bowl","eFootball","EA Sports FC Mobile"] },
  { match: ["free moba"], tags: ["moba"], explicit: ["League of Legends","Dota 2","Heroes of the Storm","Smite 2","Predecessor","Wild Rift","Mobile Legends: Bang Bang","Honor of Kings","League of Legends","Dota 2","Heroes of the Storm","Smite 2"] },
  { match: ["free extraction"], tags: ["extraction"], explicit: ["Delta Force","Escape from Tarkov","Hunt: Showdown 1896","Tarkov Arena","Delta Force","Escape from Tarkov","Hunt: Showdown 1896","Tarkov Arena","Delta Force","Escape from Tarkov"] },
  { match: ["free roguelikes"], tags: ["roguelike"], explicit: ["HoloCure","Realm of the Mad God","Shattered Pixel Dungeon","Brogue CE","Dungeon Crawl Stone Soup","NetHack","HoloCure","Realm of the Mad God","Shattered Pixel Dungeon","Brogue CE","Dungeon Crawl Stone Soup","NetHack"] },
  { match: ["free visual novels"], tags: ["visual-novel"], explicit: ["Doki Doki Literature Club","Katawa Shoujo","Digital: A Love Story","Narcissu","Doki Doki Literature Club","Katawa Shoujo","Digital: A Love Story","Narcissu","Doki Doki Literature Club","Katawa Shoujo"] },
  { match: ["free indie games on itch"], tags: ["browser"], explicit: ["itch.io top free games","Doki Doki Literature Club","Katawa Shoujo","Digital: A Love Story","Narcissu","itch.io top free games","Doki Doki Literature Club","Katawa Shoujo","Digital: A Love Story","Narcissu"] },
  { match: ["free games for kids"], tags: ["kids"], explicit: ["Roblox","Fortnite","Minecraft","Poki top games","Crazygames top games","Fall Guys","Stumble Guys","Brawlhalla","Rocket League","SuperTuxKart","Roblox","Fortnite"] },
  { match: ["play with friends"], tags: ["multiplayer"], explicit: ["Fortnite","Roblox","Fall Guys","Stumble Guys","Brawlhalla","Rocket League","Among Us (mobile)","Gartic Phone","Skribbl.io","Town of Salem (free)","Fortnite","Roblox"] },
  { match: ["free vr"], tags: ["vr"], explicit: ["Rec Room","VRChat","Bigscreen","The Lab","Google Earth VR","Aircar","Rec Room","VRChat","Bigscreen","The Lab"] },
  { match: ["under 1gb"], tags: ["small"], explicit: ["Bongo Cat","HoloCure","Cookie Clicker","Universal Paperclips","Snake Game","2048","Minesweeper","Doki Doki Literature Club","Katawa Shoujo","Bongo Cat","HoloCure","Cookie Clicker"] },
  { match: ["steam deck"], tags: ["deck"], explicit: ["Counter-Strike 2","Dota 2","Team Fortress 2","Warframe","Path of Exile","Bongo Cat","HoloCure","THE FINALS","Delta Force","Counter-Strike 2","Dota 2","Warframe"] },
  { match: ["free linux"], tags: ["linux"], explicit: ["0 A.D.","OpenTTD","Mindustry","Luanti (Minetest)","SuperTuxKart","The Battle for Wesnoth","Veloren","Cataclysm: Dark Days Ahead","Beyond All Reason","OpenRA","0 A.D.","OpenTTD"] },
  { match: ["free mac"], tags: ["mac"], explicit: ["0 A.D.","OpenTTD","Mindustry","Luanti (Minetest)","SuperTuxKart","The Battle for Wesnoth","Veloren","Cataclysm: Dark Days Ahead","Beyond All Reason","OpenRA","0 A.D.","OpenTTD"] },
  { match: ["free demos worth trying"], tags: ["demo"], explicit: ["Steam Next Fest demos guide","Deltarune Chapter 1 (free demo)","Last Epoch (demo/free trial)","Grim Dawn (demo)","Hitman Free Starter Pack","Steam Next Fest demos guide","Deltarune Chapter 1 (free demo)","Last Epoch (demo/free trial)","Grim Dawn (demo)","Hitman Free Starter Pack"] },
  { match: ["holiday break"], tags: ["multiplayer"], explicit: ["Fortnite","Roblox","Fall Guys","Stumble Guys","Brawlhalla","Rocket League","Among Us (mobile)","Gartic Phone","Skribbl.io","Town of Salem (free)","Fortnite","Roblox"] },
  { match: ["gift-test"], tags: ["f2p"], explicit: ["Fortnite","Roblox","Warframe","Path of Exile","Counter-Strike 2","Dota 2","League of Legends","Valorant","Apex Legends","Marvel Rivals","Fortnite","Roblox"] },
  { match: ["new-year gaming resolutions"], tags: ["f2p"], explicit: ["Warframe","Path of Exile","Counter-Strike 2","Dota 2","League of Legends","Valorant","Apex Legends","Marvel Rivals","Genshin Impact","Fortnite","Warframe","Path of Exile"] },
  { match: ["slow internet"], tags: ["offline"], explicit: ["Wordle","NYT Connections","Snake Game","Cookie Clicker","Universal Paperclips","2048","Minesweeper","Sudoku","Wordle","NYT Connections","Snake Game","Cookie Clicker"] },
  { match: ["2 players on one pc"], tags: ["multiplayer"], explicit: ["Fall Guys","Stumble Guys","Brawlhalla","Rocket League","Among Us (mobile)","Gartic Phone","Skribbl.io","Town of Salem (free)","Fall Guys","Stumble Guys","Brawlhalla","Rocket League"] },
  { match: ["free city builders"], tags: ["simulation"], explicit: ["OpenTTD","OpenRCT2","Cities: Skylines","Anno 1800","Manor Lords","OpenTTD","OpenRCT2","Cities: Skylines","Anno 1800","Manor Lords","OpenTTD","OpenRCT2"] },
  { match: ["tower defense"], tags: ["tower-defense"], explicit: ["Mindustry","Arknights","Bloons TD 6","Plants vs. Zombies (original)","Kingdom Rush","Mindustry","Arknights","Bloons TD 6","Plants vs. Zombies (original)","Kingdom Rush","Mindustry","Arknights"] },
  { match: ["idle and clicker"], tags: ["idle"], explicit: ["Bongo Cat","Cookie Clicker","Universal Paperclips","HoloCure","Tiny Fishing","Bongo Cat","Cookie Clicker","Universal Paperclips","HoloCure","Tiny Fishing","Bongo Cat","Cookie Clicker"] },
  { match: ["word and trivia"], tags: ["word"], explicit: ["Wordle","NYT Connections","NYT Strands","Waffle Game","Wordle alternatives (Quordle, Octordle, Worldle)","Wordle","NYT Connections","NYT Strands","Waffle Game","Wordle alternatives (Quordle, Octordle, Worldle)","Wordle","NYT Connections"] },
  { match: ["free platformers"], tags: ["platformer"], explicit: ["Celeste","Hollow Knight","Ori and the Will of the Wisps","Celeste","Hollow Knight","Ori and the Will of the Wisps","Celeste","Hollow Knight","Ori and the Will of the Wisps","Celeste"] },
  { match: ["free space games"], tags: ["pc"], explicit: ["Endless Sky","Naev","Pioneer Space Sim","EVE Online","Star Trek Online","Endless Sky","Naev","Pioneer Space Sim","EVE Online","Star Trek Online","Endless Sky","Naev"] },
  { match: ["free medieval"], tags: ["rpg"], explicit: ["Warframe","Path of Exile","Lost Ark","Guild Wars 2","Black Desert Online","Warframe","Path of Exile","Lost Ark","Guild Wars 2","Black Desert Online","Warframe","Path of Exile"] },
  { match: ["free zombie"], tags: ["survival"], explicit: ["Unturned","Rust","7 Days to Die","DayZ","Project Zomboid","Unturned","Rust","7 Days to Die","DayZ","Project Zomboid","Unturned","Rust"] },
  { match: ["anime-style"], tags: ["rpg"], explicit: ["Genshin Impact","Honkai: Star Rail","Zenless Zone Zero","Wuthering Waves","Tower of Fantasy","Infinity Nikki","Honkai Impact 3rd","Genshin Impact","Honkai: Star Rail","Zenless Zone Zero","Wuthering Waves","Tower of Fantasy"] },
  { match: ["pixel art"], tags: ["pc"], explicit: ["HoloCure","Realm of the Mad God","Shattered Pixel Dungeon","Brogue CE","Dungeon Crawl Stone Soup","NetHack","HoloCure","Realm of the Mad God","Shattered Pixel Dungeon","Brogue CE","Dungeon Crawl Stone Soup","NetHack"] },
  { match: ["free cozy"], tags: ["simulation"], explicit: ["Township","Hay Day","Stardew Valley","Animal Crossing: New Horizons","The Sims 4 (free base game)","Township","Hay Day","Stardew Valley","Animal Crossing: New Horizons","The Sims 4 (free base game)","Township","Hay Day"] },
  { match: ["story-driven"], tags: ["rpg"], explicit: ["Deltarune Chapter 1 (free demo)","Doki Doki Literature Club","Katawa Shoujo","Digital: A Love Story","Narcissu","Deltarune Chapter 1 (free demo)","Doki Doki Literature Club","Katawa Shoujo","Digital: A Love Story","Narcissu"] },
  { match: ["hero shooters"], tags: ["hero-shooter"], explicit: ["Overwatch 2","Marvel Rivals","Paladins","Team Fortress 2","Apex Legends","Overwatch 2","Marvel Rivals","Paladins","Team Fortress 2","Apex Legends","Overwatch 2","Marvel Rivals"] },
  { match: ["auto battlers"], tags: ["auto-battler"], explicit: ["Teamfight Tactics","Auto Chess","Teamfight Tactics","Auto Chess","Teamfight Tactics","Auto Chess","Teamfight Tactics","Auto Chess"] },
  { match: ["free rhythm"], tags: ["rhythm"], explicit: ["Osu!","Friday Night Funkin","Fortnite Festival","Osu!","Friday Night Funkin","Fortnite Festival","Osu!","Friday Night Funkin"] },
  { match: ["free party"], tags: ["party"], explicit: ["Fall Guys","Stumble Guys","Among Us (mobile)","Gartic Phone","Skribbl.io","Town of Salem (free)","Gartic.io","Fall Guys","Stumble Guys","Among Us (mobile)","Gartic Phone","Skribbl.io"] },
  { match: ["football (soccer)"], tags: ["sports"], explicit: ["eFootball","EA Sports FC Mobile","Retro Bowl","FIFA-style browser games","eFootball","EA Sports FC Mobile","Retro Bowl","FIFA-style browser games","eFootball","EA Sports FC Mobile"] },
  { match: ["free basketball"], tags: ["sports"], explicit: ["NBA 2K26","Retro Bowl","eFootball","NBA 2K26","Retro Bowl","eFootball","NBA 2K26","Retro Bowl"] },
  { match: ["free open-world"], tags: ["open-world"], explicit: ["Genshin Impact","Tower of Fantasy","Infinity Nikki","Wuthering Waves","Roblox","Luanti (Minetest)","Genshin Impact","Tower of Fantasy","Infinity Nikki","Wuthering Waves","Roblox","Luanti (Minetest)"] },
  { match: ["turn-based"], tags: ["strategy"], explicit: ["The Battle for Wesnoth","Freeciv","Unciv","Honkai: Star Rail","Arknights","The Battle for Wesnoth","Freeciv","Unciv","Honkai: Star Rail","Arknights","The Battle for Wesnoth","Freeciv"] },
  { match: ["metroidvanias"], tags: ["metroidvania"], explicit: ["Hollow Knight","Ori and the Will of the Wisps","Blasphemous 2","Castlevania: Belmont's Curse","Mina the Hollower","Hollow Knight","Ori and the Will of the Wisps","Blasphemous 2","Castlevania: Belmont's Curse","Mina the Hollower"] },
  { match: ["free crafting"], tags: ["survival"], explicit: ["Unturned","Rust","7 Days to Die","DayZ","Project Zomboid","Unturned","Rust","7 Days to Die","DayZ","Project Zomboid","Unturned","Rust"] },
  { match: ["fishing and farming"], tags: ["fishing"], explicit: ["Fishing Planet","Russian Fishing 4","Township","Hay Day","Stardew Valley","Farming Simulator 25","Fishing Planet","Russian Fishing 4","Township","Hay Day","Stardew Valley","Farming Simulator 25"] },
];

export function themeFor(topic) {
  const t = topic.toLowerCase();
  for (const th of ROUNDUP_THEMES) {
    if (th.match.some((m) => t.includes(m))) return th;
  }
  return null;
}

// ── Bespoke content for guides, explainers and series (ranks 3, 8, 9, 83–89) ──
// Each entry: intro (paragraphs), sections (h2 + html), faqs.
export const SPECIAL_CONTENT = {
  3: {
    intro: [
      "Every Thursday, the Epic Games Store gives away free games. Not trials, not demos — full games you keep forever. If you claim them, they are yours. Miss them, and they go back to full price.",
      "This guide explains exactly how the Epic free-games giveaway works, how to claim in under a minute, and how to never miss a week again. It is evergreen: the games change every week, but the system does not.",
    ],
    sections: [
      ["How the Epic giveaway works", "<p>Every week, Epic announces one or more games that will be free for a limited time — usually a week. The announcement drops on Thursday, the free period runs for seven days, and you claim by adding the game to your library. Once claimed, the game is yours forever, even if you never install it.</p><p>The games vary wildly: indie gems, AAA titles, DLC packs and bundles. Some weeks are small, some are huge. The only way to know is to check every Thursday.</p>"],
      ["How to claim in under a minute", "<ol><li>Open the <a href='https://www.epicgames.com/store/en-US/free-games'>Epic Games Store free games page</a> (app or website) and sign in.</li><li>Go to the Free Games section.</li><li>Click the free game and press Get.</li><li>Confirm the order — it will show $0.00.</li><li>Done. The game is in your library forever.</li></ol><p>That is it. No payment method is required to claim free games, though Epic may ask for one for verification. Never enter payment details on a site that is not epicgames.com.</p>"],
      ["How to never miss a week", "<ul><li>Bookmark the Epic Free Games page and check every Thursday.</li><li>Turn on Epic's email notifications for free games.</li><li>Claim first, decide later. Claiming costs nothing and keeps the game forever.</li><li>Check the coming-next-week banner so you know what is next.</li></ul><p>Our FreeGameplay weekly series will track the giveaway too. Bookmark this page and check back every Thursday.</p>"],
      ["What to do with free games you do not want", "<p>Claim them anyway. A free game in your library is a free game forever. You can install it months or years later when you have time. The only cost is one click.</p>"],
    ],
    faqs: [
      ["Is it really free forever?", "Yes. Once you claim a free game, it stays in your Epic library forever. Epic has never revoked claimed free games."],
      ["Do I need to pay anything?", "No. Claiming free games costs $0.00. You do not need a payment method to claim, though Epic may ask you to verify your account."],
      ["What if I miss a week?", "The game goes back to full price. You cannot claim it later for free. That is why claiming every week, even for games you do not want yet, is the smart move."],
      ["Is it safe?", "Yes, when you use the official Epic Games Store. Never claim free games from unofficial sites."],
    ],
  },
  8: {
    intro: [
      "There are more ways to play games for free than ever before — and more scams pretending to offer them. This guide maps every legitimate free route in one place, so you know exactly where to go and what to avoid.",
      "FreeGameplay covers free-to-play games, open-source games, browser games, demos, trials and giveaways. Everything in this guide is legal, safe and from an official source.",
    ],
    sections: [
      ["The seven legitimate free routes", "<ol><li><strong>Free-to-play games</strong> — the full game is free, with optional cosmetics. Examples: <a href='https://www.fortnite.com/'>Fortnite</a>, <a href='https://www.warframe.com/'>Warframe</a>, <a href='https://store.steampowered.com/app/570/Dota_2/'>Dota 2</a>.</li><li><strong>Browser games</strong> — play instantly with no download. Examples: <a href='https://www.nytimes.com/games/wordle/'>Wordle</a>, <a href='https://snake.google/'>Snake</a>, <a href='https://poki.com/'>Poki games</a>.</li><li><strong>Open-source games</strong> — free forever from official sites. Examples: <a href='https://play0ad.com/'>0 A.D.</a>, <a href='https://www.openttd.org/'>OpenTTD</a>, <a href='https://mindustrygame.github.io/'>Mindustry</a>.</li><li><strong>Demos and trials</strong> — a free slice of a paid game. Examples: <a href='https://store.steampowered.com/sale/nextfest'>Steam Next Fest demos</a>, <a href='https://deltarune.com/'>Deltarune Chapter 1</a>.</li><li><strong>Free weekends and trials</strong> — paid games free for a limited time. Check the official store page on <a href='https://store.steampowered.com/'>Steam</a>.</li><li><strong>Giveaways</strong> — <a href='https://www.epicgames.com/store/en-US/free-games'>Epic's weekly free games</a>, <a href='https://www.gog.com/'>GOG giveaways</a>, <a href='https://gaming.amazon.com/'>Prime Gaming loot</a>.</li><li><strong>Free base games</strong> — the base game is free, expansions are paid. Example: The Sims 4, StarCraft II.</li></ol>"],
      ["How to choose the right route", "<p>If you want a game to play tonight with no install, choose browser games. If you want a deep game you can play for hundreds of hours, choose free-to-play or open source. If you want a specific paid game, look for a demo, trial or free weekend first. If you want a backlog of games for free, claim Epic's weekly giveaways.</p>"],
      ["What to never do", "<ul><li>Never use a site offering a paid game for free. It is malware, a scam, or both.</li><li>Never enter your Steam, Epic or console password anywhere except the official site.</li><li>Never install a game from a random download site. Always use the official store or site.</li><li>Never pay for a free game. If a site asks for payment for a free game, it is a scam.</li></ul>"],
    ],
    faqs: [
      ["What is the safest free route?", "Browser games and open-source games from official sites are the safest. There is nothing to install and nothing to pay for."],
      ["Can I really play AAA games for free?", "Yes. Fortnite, Warframe, Dota 2, League of Legends and many more are full AAA games that are free to play."],
      ["How do I find free games?", "Start with our roundups: Best free PC games, Best free browser games, Best free open-source games. Every pick links to its official source."],
      ["What about free weekends?", "Check the official store page for the game. Free weekends are announced there and on the publisher's official site."],
    ],
  },
  9: {
    intro: [
      "Search for any popular game plus the word free, and you will find sites offering it. Almost all of them are scams. This guide explains how to spot fake download sites, what they do to your computer, and how to get every game safely from its official source.",
      "FreeGameplay only links to official sources. This guide explains why, and how to protect yourself everywhere else on the web.",
    ],
    sections: [
      ["What fake download sites actually do", "<p>Fake download sites are not free games. They are traps. Common tricks include:</p><ul><li>Fake download buttons that install adware, browser hijackers or malware.</li><li>Password fields that steal your Steam, Epic or email credentials.</li><li>Subscription traps that charge you monthly for nothing.</li><li>Fake surveys and countdown timers designed to waste your time and data.</li></ul><p>None of these sites can give you a paid game for free. They do not have it. They only have your attention and your data.</p>"],
      ["How to spot a fake site in ten seconds", "<ol><li>Check the address. Official sites are the publisher's domain or a major store (Steam, Epic, PlayStation, Xbox, Nintendo).</li><li>Look for words promising pirated or unofficial copies. Any site using them is unsafe and illegal.</li><li>Count the download buttons. More than one is a red flag.</li><li>Check for spelling errors, broken English and aggressive pop-ups.</li><li>Ask: if this game is paid, how could this site give it away free? It cannot. Leave.</li></ol>"],
      ["The official route for every game", "<p>Every game in our library links to its official source: the publisher's site, <a href='https://store.steampowered.com/'>Steam</a>, <a href='https://www.epicgames.com/store/en-US/free-games'>Epic</a>, PlayStation Store, Xbox, Nintendo, or the official app store. That is the only safe route. If you cannot find the official page, search the exact game name plus the publisher name — never plus the word free.</p>"],
      ["What to do if you already clicked", "<ul><li>Close the tab immediately. Do not click anything else.</li><li>Run a full scan with your antivirus.</li><li>Change your passwords for any site you entered credentials on.</li><li>Check your browser extensions and remove anything you do not recognise.</li></ul>"],
    ],
    faqs: [
      ["Can an unofficial free site be safe?", "No. If a site offers a paid game for free, it is unsafe by definition. It cannot legally give you the game, so it is giving you something else — usually malware."],
      ["What is the safest way to get free games?", "Use official sources only: free-to-play games from their official sites, browser games from their official domains, open-source games from their official sites, and giveaways from Epic, GOG and Prime Gaming."],
      ["I clicked a fake download button. What now?", "Close the tab, run an antivirus scan, change your passwords, and check your browser extensions. Do not install anything the site asked you to install."],
      ["Why does FreeGameplay only link to official sources?", "Because official sources are safe, legal and free. Fake sites are none of those things. We would rather link to fewer games safely than to more games dangerously."],
    ],
  },
  83: {
    intro: [
      "Steam runs free weekends, free promos and free-to-play events throughout the year. This guide explains how they work, how to claim them, and how to never miss one.",
      "Steam free weekends let you play a paid game for free for a few days. If you love it, you can buy it at a discount. If you do not, you have lost nothing.",
    ],
    sections: [
      ["How Steam free weekends work", "<p>Publishers offer a game free to play for a weekend — usually Thursday to Monday. You add the game to your library, install it, and play the full game (or a large part of it) for free. Your progress and achievements are kept if you buy the game later. Browse current free weekends on <a href='https://store.steampowered.com/'>Steam</a>.</p>"],
      ["How to claim a Steam free weekend", "<ol><li>Open Steam and go to the game's store page.</li><li>Look for the Free Weekend banner.</li><li>Click Play Free Now and install the game.</li><li>Play as much as you like until the weekend ends.</li></ol><p>When the weekend ends, the game locks. Your progress stays saved. If you buy the game later, you pick up where you left off.</p>"],
      ["What to play first", "<p>Free weekends are short. Prioritise the main campaign or the modes you care about most. If you love it, buy it during the weekend — it is usually discounted. If you do not, you have lost nothing.</p>"],
      ["How to never miss one", "<ul><li>Follow publishers on Steam to get notified of free weekends.</li><li>Check Steam's front page every Thursday — free weekends are featured there.</li><li>Wishlist games you want to try. Steam emails you when they go on sale or free weekend.</li></ul>"],
    ],
    faqs: [
      ["Do I keep the game after the weekend?", "No. The game locks when the weekend ends. But your progress is saved, and you can buy the game at a discount and continue."],
      ["Can I play the full game for free?", "Usually yes — the full game, not a demo. Some free weekends include DLC, some do not. Check the store page for details."],
      ["Is it safe?", "Yes. Free weekends are run by Steam itself. Only claim them on store.steampowered.com."],
      ["What if I miss it?", "The game goes back to full price. But it will likely go on sale soon, and free weekends repeat."],
    ],
  },
  84: {
    intro: [
      "Prime Gaming gives away free games, in-game loot and a free Twitch subscription every month. If you have Amazon Prime, you are already entitled to all of it — you just have to claim it.",
      "This guide explains how Prime Gaming works, how to claim your free games, and how to never miss a month.",
    ],
    sections: [
      ["How Prime Gaming works", "<p>Prime Gaming is included with Amazon Prime. Every month, Amazon offers a batch of free games (usually PC games via GOG, Epic or Amazon's own store) plus in-game loot for popular free-to-play games. You claim them on the <a href='https://gaming.amazon.com/'>Prime Gaming page</a> and keep them forever.</p>"],
      ["How to claim your free games", "<ol><li>Go to the Prime Gaming page and sign in with your Amazon account.</li><li>Browse the free games for this month.</li><li>Click Claim on each game you want.</li><li>Follow the link to the store (GOG, Epic or Amazon) and add the game to your library.</li></ol><p>Claimed games are yours forever. You can install them months later.</p>"],
      ["What to claim first", "<p>Claim the games you want most first. Prime Gaming games are claimed in order, and popular months can run out of keys. Claim everything you might want, even if you do not install it right away.</p>"],
      ["How to never miss a month", "<ul><li>Bookmark the Prime Gaming page and check on the first of every month.</li><li>Turn on Prime Gaming email reminders.</li><li>Claim first, decide later. Claiming costs nothing.</li></ul>"],
    ],
    faqs: [
      ["Do I need Prime to claim?", "Yes. Prime Gaming requires an active Amazon Prime membership. If you have Prime, you already have it."],
      ["Do I keep the games forever?", "Yes. Claimed games stay in your library forever, even if you cancel Prime later."],
      ["What kinds of games are offered?", "A mix of indie games, classic titles and DLC. The quality varies by month, which is why claiming everything is the smart move."],
      ["Is it safe?", "Yes, when you claim on gaming.amazon.com and redeem on the official store linked there."],
    ],
  },
  85: {
    intro: [
      "GOG gives away free games regularly — full games you keep forever, with no DRM. This guide explains how GOG giveaways work and how to claim them.",
      "GOG is a store that sells DRM-free games. Its giveaways are the same games, free for a limited time.",
    ],
    sections: [
      ["How GOG giveaways work", "<p>GOG announces free games on its <a href='https://www.gog.com/'>front page</a> and in its newsletter. The game is free for a few days. You add it to your GOG library and it is yours forever — no DRM, no launcher required, no expiry.</p>"],
      ["How to claim", "<ol><li>Go to gog.com and sign in (or create a free account).</li><li>Click the free game on the front page.</li><li>Press Add to Library.</li><li>Done. The game is yours forever.</li></ol>"],
      ["What to claim", "<p>Claim every free game, even ones you do not plan to play immediately. GOG free games are yours forever with no DRM, so a claimed game is a game you own outright. You can install it years later on any machine.</p>"],
      ["Why GOG giveaways are great", "<p>GOG games are DRM-free, which means you can install them on any machine, back them up, and play them offline. A GOG free game is a game you truly own.</p>"],
    ],
    faqs: [
      ["Do I keep GOG free games forever?", "Yes. Once added to your library, they are yours forever."],
      ["Do I need the GOG launcher?", "No. GOG games can be downloaded and installed directly. The launcher is optional."],
      ["Is it safe?", "Yes. GOG is a legitimate store. Only claim giveaways on gog.com."],
      ["How often does GOG give away games?", "Several times a year, plus seasonal events. Check the front page regularly."],
    ],
  },
  87: {
    intro: [
      "Pay-to-win is the most misunderstood term in gaming. Some free games are fair, some are not, and the difference matters. This guide explains what pay-to-win actually means, how to spot it, and which free games are fair.",
      "FreeGameplay covers free games honestly. This guide is how we judge them.",
    ],
    sections: [
      ["What pay-to-win actually means", "<p>Pay-to-win means spending money gives you a gameplay advantage that free players cannot earn. It is not about cosmetics, battle passes or convenience. It is about power.</p><p>A game is pay-to-win if a paying player can buy something that makes them stronger than a free player who plays equally well. If the advantage can be earned free, it is not pay-to-win — it is pay-to-progress-faster, which is a different (and fairer) model.</p>"],
      ["How to spot pay-to-win in five minutes", "<ol><li>Check the store. Does it sell power, gear, currency for gear, or only cosmetics?</li><li>Check the progression. Can free players earn everything, just slower?</li><li>Check the PvP. Is ranked fair, or does gear decide matches?</li><li>Check the community. Do free players reach the top? If yes, it is fair.</li></ol>"],
      ["Free games that are fair", "<p><a href='https://www.warframe.com/'>Warframe</a>, <a href='https://store.steampowered.com/app/570/Dota_2/'>Dota 2</a>, <a href='https://www.leagueoflegends.com/'>League of Legends</a>, <a href='https://store.steampowered.com/app/730/Counter-Strike_2/'>Counter-Strike 2</a>, <a href='https://www.fortnite.com/'>Fortnite</a>, <a href='https://www.ea.com/games/apex-legends'>Apex Legends</a>, <a href='https://www.rocketleague.com/'>Rocket League</a>, <a href='https://www.guildwars2.com/'>Guild Wars 2</a> and <a href='https://www.pathofexile.com/'>Path of Exile</a> are all fair: the store sells cosmetics, convenience and choice — never power. You can reach the top of any of them without spending a cent.</p>"],
      ["Free games to play carefully", "<p>Some mobile games and gacha games are pay-to-win or pay-to-progress aggressively. They are still fun free, but go in knowing the monetization is designed to tempt you. Set a budget, or play free and ignore the store.</p>"],
    ],
    faqs: [
      ["Is free-to-play the same as pay-to-win?", "No. Free-to-play is a business model. Pay-to-win is a specific design choice within it. Many free-to-play games are completely fair."],
      ["Are battle passes pay-to-win?", "Usually not. Battle passes sell cosmetics and currency. If they sell power, that is pay-to-win. Check what the pass contains."],
      ["How can I tell if a game is fair?", "Ask: can a free player reach the top? If yes, it is fair. If paying is required to compete, it is pay-to-win."],
      ["Does FreeGameplay recommend pay-to-win games?", "We cover free games honestly, including their monetization. We flag aggressive models so you can decide for yourself."],
    ],
  },
  88: {
    intro: [
      "Free-to-play, freemium, battle pass, gacha — the words are confusing, and the confusion is sometimes deliberate. This guide explains what each term actually means in plain English.",
      "Once you understand the models, you can judge any free game in minutes.",
    ],
    sections: [
      ["Free-to-play", "<p>Free-to-play means the full game is free. The developer makes money from optional purchases: cosmetics, battle passes, convenience and choice. <a href='https://www.warframe.com/'>Warframe</a>, <a href='https://store.steampowered.com/app/570/Dota_2/'>Dota 2</a> and <a href='https://www.fortnite.com/'>Fortnite</a> are free-to-play.</p>"],
      ["Freemium", "<p>Freemium means a free version with a paid version. The free version is a real game, but the paid version has more content, fewer limits or faster progression. The Sims 4 (free base game) and StarCraft II (free campaign) are freemium.</p>"],
      ["Battle pass", "<p>A battle pass is a seasonal track of rewards. The free track gives rewards for playing. The paid track gives more, better and exclusive rewards. Battle passes sell cosmetics and currency, not power — in fair games.</p>"],
      ["Gacha", "<p>Gacha means random pulls: you pay for a chance at a character, card or item. <a href='https://genshin.hoyoverse.com/'>Genshin Impact</a>, <a href='https://hsr.hoyoverse.com/'>Honkai: Star Rail</a> and many mobile games use gacha. Free players get pulls from playing; paying players get more pulls faster.</p>"],
      ["How to judge any free game", "<p>Ask three questions: What does the store sell? Can free players earn everything? Can a free player reach the top? If the answer to the last question is yes, the game is fair. If paying is required to compete, it is pay-to-win. That is all you need to know.</p>"],
      ["Pay-to-win vs pay-to-progress", "<p>Pay-to-win sells power. Pay-to-progress sells speed. Both tempt you to spend, but only pay-to-win makes free players uncompetitive. Fair games are pay-to-progress at worst, and often neither.</p>"],
    ],
    faqs: [
      ["Is free-to-play a scam?", "No. Free-to-play is a legitimate business model used by some of the best games ever made. The question is always: what does the store sell?"],
      ["What is the difference between free-to-play and freemium?", "Free-to-play gives you the full game free. Freemium gives you a free version with a paid full version. Both are legitimate."],
      ["Are gacha games pay-to-win?", "Some are, some are not. If gacha pulls give power that free players cannot earn, it is pay-to-win. If free players can earn the same characters, it is pay-to-progress."],
      ["How do I judge a free game?", "Check the store, check the progression, and ask: can a free player reach the top? That answer tells you everything."],
    ],
  },
  89: {
    intro: [
      "Cloud gaming lets you play on any device by streaming the game from a server. Several services offer free tiers. This guide compares them honestly so you can pick the one worth your time.",
      "Cloud gaming is great for trying games without installing them. Start with <a href='https://www.nvidia.com/en-us/geforce-now/'>GeForce Now</a> or <a href='https://www.xbox.com/en-US/games/cloud-gaming'>Xbox Cloud Gaming</a>. It is not great for competitive play or slow connections. Here is the honest picture.",
    ],
    sections: [
      ["How cloud gaming free tiers work", "<p>Free tiers give you limited playtime, a queue, or a small game library. They are designed to get you to pay. The question is whether the free tier is good enough to be useful.</p>"],
      ["What to look for", "<ul><li>Latency. Cloud gaming needs a fast connection. If your ping is high, do not bother.</li><li>Library. Does the free tier include games you actually want?</li><li>Queue. Free tiers often queue behind paying users. A long queue kills the experience.</li><li>Quality. Free tiers often stream at lower resolution. Check what you get.</li></ul>"],
      ["Free tiers worth trying", "<p>GeForce Now's free tier is the most generous: a real library with a queue. Xbox Cloud Gaming requires Game Pass, so it is not truly free. Google Stadia is gone. Try GeForce Now first, and measure your latency before you commit to anything.</p>"],
      ["The honest verdict", "<p>Cloud gaming free tiers are best for trying a game before you buy it, or for playing a casual game on a device that cannot run it. They are not a replacement for installing games you love. For most players, a free-to-play game you install is better than a cloud game you stream.</p>"],
    ],
    faqs: [
      ["Is cloud gaming free?", "Some services offer free tiers, but they are limited. The full experience requires a subscription."],
      ["Is cloud gaming good for competitive games?", "No. Latency makes competitive play frustrating. Install competitive games locally instead."],
      ["What do I need for cloud gaming?", "A fast, stable internet connection and a modern browser or app. Wired ethernet is best."],
      ["Should I use cloud gaming or install games?", "Install games you love. Use cloud gaming to try games before you buy, or to play casual games on weak devices."],
    ],
  },
};

export const SAFETY_FOOTER = "<p><em>FreeGameplay only links to official sources. If a site offers a paid game for free, it is a scam. Always get games from the official site or store.</em></p>";

export const OFFICIAL_ROUTE_NOTE = "<p><strong>Official route:</strong> Get this game only from the official source linked above. Never use unofficial download sites.</p>";

// ── Expanded FAQ banks (v2) — pick 8 per post, rotated by rank ──
FAQ_BANKS.f2p.push(
  ["How do I avoid pay-to-win traps?", "Play for a week without spending and watch what the store sells. If it sells only cosmetics, passes and convenience, you are fine. If it sells power, treat the game as a live-service store and decide whether the grind is fun for you."],
  ["Can free players reach the top?", "In fair free-to-play games, yes. The store should never sell anything that ranks you higher than an equally skilled free player. Check the competitive scene for free players — if they exist there, the game is fair."],
  ["Is my progress safe?", "Yes, on official clients. Never use modified clients or third-party account services. If the publisher bans modified clients (almost all do), you lose everything."],
  ["What happens if I stop playing?", "Your account stays. Most free games are live services; content rotates with seasons. You can step away and return — the game will be waiting, free, whenever you come back."],
  ["Are free-to-play games legal?", "Yes. Free-to-play games are the legal, official distribution model for some of the biggest games ever made. Downloading them from official sources is always legal."],
  ["Do free games have ads?", "Rarely in the client itself. Some mobile games show ads; most PC and console free-to-play games do not. If ads interrupt gameplay often, the game is built to sell you things — judge it by that."],
);
FAQ_BANKS.paid.push(
  ["Where should I buy it?", "From the official store: the publisher's site, Steam, the PlayStation Store, Xbox, Nintendo or the platform storefront you already use. Never from key resellers — the keys are often stolen or region-locked."],
  ["Will it go on sale?", "Almost certainly. Paid games cycle through sales regularly — big franchises go 30-70% off several times a year. Wishlist it and wait."],
  ["Can I get a refund?", "On Steam and most consoles, yes, inside the refund window (Steam: under 2 hours played / 14 days, others vary). Check the store policy before buying. Refunds are part of the official route."],
  ["Is Game Pass a good route?", "If the game is in your subscription library, it is the best deal: it costs what you already pay. Check your subscription before buying separately."],
  ["What about deluxe or ultimate editions?", "They add cosmetics, soundtracks and early access — not gameplay power. The standard edition is almost always enough. Only buy up if a deluxe contains something you truly want."],
  ["Is it worth full price?", "If you love the genre, yes. Try the free routes first: a demo, a trial, a free weekend. If none exist, wishlist it and wait for a sale instead of impulse-buying at full price."],
);
FAQ_BANKS.browser.push(
  ["Does it work on mobile?", "Many browser games work on phones and tablets through the same URL. Try the official page on your phone — if the controls do not fit, the desktop version is the best experience."],
  ["Will it run on an old computer?", "Yes. Browser games are built for wide compatibility. If your browser is updated, almost any browser game will run."],
  ["Is it safe to play?", "The official game is safe. Only play on the official domain. Clone sites copy the visual identity of real games and serve malware — the URL is the tell, not the graphics."],
  ["Can I save my progress?", "Some browser games save to your account or browser storage; others reset each visit. Check the official page for save options. Incognito mode usually wipes progress."],
  ["Are browser games really free?", "Yes. The official version is free. Some show ads between sessions to support the developers — that is how the game stays free."],
  ["What is the best ad-free route?", "Many browser games offer premium, ad-free or offline editions. Check the official site for a premium option. It is usually a one-time, optional purchase."],
);
FAQ_BANKS.oss.push(
  ["Can I modify the game?", "Yes — that is the point of open source. The code is public. You can mod it, fork it, translate it, and even redistribute it under the project's license. Check the license for the exact terms."],
  ["How do I update it?", "Through the official site or the project's release page (often GitHub). Download the new build over the old. Save files are usually portable — back them up first."],
  ["Is support available?", "Yes, from the community. Official wikis, forums, Discord servers and issue trackers are where the answers live. Maintainers and veteran players answer quickly."],
  ["Will it work offline?", "Usually yes. Open-source games rarely phone home or require a connection. That is one of their biggest advantages over live-service titles."],
  ["Can I play it on Linux or Steam Deck?", "Very often, yes. Many open-source games run natively on Linux and Steam Deck. Check the official site for supported platforms."],
  ["Why would developers give games away?", "Passion, reputation and a love of the craft. Communities keep projects alive by contributing code, art, translations and donations. If you enjoy the game, consider donating or contributing."],
);


// ── Progression path banks (model-specific) ──
export const PROGRESSION_BANKS = {
  f2p: [
    ["Week one", "Finish the tutorial or opening quests. Learn the core loop, pick one mode to main, and set your graphics/sensitivity before you judge the game."],
    ["Month one", "Reach the intermediate ranks or the first few regions/chapters. You will start seeing why players stay — deeper systems, better rewards, real community."],
    ["Long-term", "Join a guild/clan/frequency if you enjoy it. Follow the seasonal roadmap, set a collection or rank goal, and ignore the store until you have nothing else you want to do."],
  ],
  paid: [
    ["Hour one", "Play the opening slowly. Paid games front-load their tutorial; systems unlock over the first few hours. Rushing past them is the #1 regret."],
    ["First day", "Push through the first act/chapter and let the systems open up. Note what you enjoy — that tells you whether the full price was fair."],
    ["First weeks", "If the game has an endgame (NG+, post-game, challenge modes), start it once you understand the mechanics. That is where the value is."],
  ],
  browser: [
    ["First session", "Play three rounds and ignore everything except the controls. Browser games are short-loop by design."],
    ["A week in", "Try one variant, one new mode or one daily challenge. The replayability is in the variety, not the campaign."],
    ["Long-term", "Bookmark it. The best browser games stay open in a tab for months — a two-minute reset between real work."],
  ],
  oss: [
    ["First hour", "Read the getting-started page, install the official build, and finish the tutorial or first scenario. Do not mod anything yet."],
    ["First sessions", "Play vanilla first. Learn the loop, then look at community mods — the best mods make a good game great."],
    ["Long-term", "Contribute. Bug reports, translations, art, or code — open-source games live on contributions. Even one good bug report helps."],
  ],
};

export function progressionFor(model) {
  return PROGRESSION_BANKS[model] ?? PROGRESSION_BANKS.f2p;
}

// ── Monetization reality checks (model + tag-aware) ──
function pick(seed, options) {
  let h = 2166136261 >>> 0;
  const s = String(seed);
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = (h * 16777619) >>> 0; }
  return options[h % options.length];
}
export function monetizationCheck(model, tags, name) {
  const tagText = (tags ?? []).join(" ");
  if (model === "f2p") {
    if (tagText.includes("mobile") || tagText.includes("android") || tagText.includes("ios")) {
      return pick(name, [
        `${name} monetizes on mobile with a store full of temptations. The free route is real — you can play everything essential for $0 — but the mobile store is designed to make you feel pressure to spend. Set a budget (zero is a valid budget) or play on PC or console where temptations are gentler.`,
        `On mobile, ${name} wears its storefront proudly: packs, passes and limited-time offers. The core game is free forever — but the mobile store is the most aggressive version of it. A strict zero budget, or the PC release, is the peaceful route.`,
        `${name} on a phone sells hardest and costs nothing. Every essential is free; the pressure to spend is a design choice, not a requirement. Decide your budget on day one — and remember zero is a complete answer.`,
      ]);
    }
    if (tagText.includes("mmorpg")) {
      return pick(name, [
        `${name} is a live-service MMO. The store sells cosmetics, mounts and conveniences. Nothing required to progress is sold — but the world is designed so paying players feel great in it. That is the trade: a rich world, free, with temptation built in.`,
        `${name} runs a convenience store next to an endless world. Mounts, dyes, queue priority: paid. Levels, raids, stories: free. Live-service MMOs survive on optional spending — your wallet is invited, never required.`,
        `As an MMO, ${name} monetizes the lifestyle, not the ledger. No paid power gates the content — but the store is permanently stocked with the things that make an avatar yours. Temptation is the product; power never is.`,
      ]);
    }
    return pick(name, [
      `${name} sells cosmetics, passes and convenience. Nothing that decides matches or locks content is sold. If you ever feel forced to pay, you are not playing the game — you are shopping in it. Step away, or treat every purchase as optional, because it is.`,
      `The ${name} store is a suggestion box, not a gate. Skins, emotes, passes: cosmetic and optional. Match outcomes and content access are never for sale. Play for free indefinitely — the store loses nothing by waiting for you.`,
      `${name} makes its money on expression, not advantage. Paying changes how you look, never how you win. If the store ever blurs that line, that is the moment to close it — and with ${name}, it does not.`,
    ]);
  }
  if (model === "paid") {
    return pick(name, [
      `${name} costs money — that is the model. The good news: no subscription, no battle pass, no currency, no store. You pay once and own the whole thing (minus any expansions). That is the fairest deal in gaming, and the free alternatives below are how you decide whether ${name} is the one for you.`,
      `${name} practices the oldest honest deal in games: money in, game out. No seasons, no passes, no economy inside — expansions are the only extra purchases, and they are obviously optional. Whether ${name} is worth that one price is what the free routes below help you test.`,
      `Buying ${name} is a single decision, not a subscription to a decision engine. One price, full game, end of transaction. The smart move is to test your appetite with the free routes first — and only if ${name} earns it, buy once.`,
    ]);
  }
  if (model === "browser") {
    return pick(name, [
      `${name} is free because of ads, sponsorships or donations. Ads are how the game survives — if you enjoy it, consider the premium/ad-free option or a donation. It keeps the servers on and the game free for everyone else.`,
      `${name} exists thanks to the quietest economy on the internet: ads between rounds and voluntary support. There is no paywall inside the game — only the option to fund the servers keeping it up for everyone.`,
      `Free browser games are not magic — they are ad-supported or donation-supported. ${name} costs you nothing because someone else's ad budget or a generous player covers the bandwidth. A bookmark is the least you can give back.`,
    ]);
  }
  return pick(name, [
    `${name} is open source and community-funded. No company can take it away, no subscription exists, and no ads will interrupt you. Donations and contributions are the only economy here — entirely optional, deeply appreciated.`,
    `${name} has no owner, no store, no license server. The code belongs to everyone — that is why it costs nothing and why it will outlive any publisher. If it adds value to your life, the project accepts donations and contributions, never payments.`,
    `Open source is ${name}'s business model and its magic trick at once. Communities maintain it, mirrors host it, and nobody can switch it off or put it behind a paywall. Support it with a bug report or a donation — never with a purchase.`,
  ]);
}

// ── Expanded mistakes banks ──
export const MODEL_MISTAKES = {
  f2p: [
    ["Spending on day one", "The store is designed to tempt you in the first sessions. Wait a week. You will know exactly what is worth it — and most players decide nothing is."],
    ["Chasing everything", "Live-service games release content constantly. Pick your mode and your event, skip the rest, and you will have more fun with fewer FOMO binges."],
  ],
  paid: [
    ["Buying the deluxe edition first", "Deluxe means early access and cosmetics — not more game. The standard edition gives you the full experience; upgrade later only if you love it."],
    ["Review-bombing the free price you never paid", "Every game at launch has rough edges. Give it two patches or wait for the definitive edition — your patience is worth 30-50% off."],
  ],
  browser: [
    ["Chasing clones and sites with similar names", "Clones steal real games' assets and serve malware. The official domain is the only safe one — check the URL before you play."],
    ["Expecting a campaign", "Browser games are short-loop. If you want a 40-hour story, this is not that — try the alternatives below."],
  ],
  oss: [
    ["Skipping the release notes and changelogs", "Open-source games patch frequently. Skim what changed before an update — sometimes a setting or a path moves."],
    ["Judging the game by its oldest forum threads", "Open-source games age quickly. Old Reddit threads about bugs are often months stale. Try the current build yourself."],
  ],
};

export function modelMistakesFor(model) {
  return MODEL_MISTAKES[model] ?? MODEL_MISTAKES.f2p;
}

// ── Generic guide/explainer FAQs (rotated by rank) ──
export const GENERIC_FAQS = [
  ["Is this really free and legal?", "Yes. Everything in this guide is an official, legal route: free games, trials, free weekends, giveaways and open-source software. We never link to unofficial download sites or piracy tools."],
  ["How often do free games rotate?", "Weekly and monthly giveaways rotate on fixed schedules: the Epic Games Store rotates free games every Thursday, Prime Gaming rotates monthly, and Steam runs free weekends around major sales. Set a reminder and claim your picks."],
  ["Do I need every free game?", "No. Claim broadly if a giveaway is due to expire, because claiming is free; but install only what you will actually play. Your library is not a trophy shelf."],
  ["Are free games safe?", "From official sources only, yes. The dangers — malware, stolen accounts, fake download sites — all live on unofficial sites. If a page is not the publisher or a major store, it is not safe."],
  ["Can I keep giveaway games forever?", "Most stores give you the license permanently once claimed (Epic is the famous example, with GOG and Steam similar). Subscription perks (Prime Gaming) keep games while you keep the subscription — check the terms."],
  ["Why do companies give games away?", "Storefronts buy players: a free game brings you into their store and community. Publishers move stock, build hype and re-engage lapsed players. You win by claiming from official sources."],
  ["What is the best way to never miss a giveaway?", "Follow official store newsletters, check the store on the day it rotates (Epic: Thursday), and bookmark giveaway trackers. Our Free This Week hub lists the current offers."],
  ["Can free games be resold later?", "Never. Reselling claimed games is against store terms and often illegal. Claim games for your own library and your own playtime."],
  ["Do I need a fast internet connection?", "For giveaways, yes, but one-time only — downloads are often big. For browser games, almost any connection works. For streaming, 10+ Mbps is recommended."],
  ["Where should I start?", "Start with one game from this guide, play it free tonight, and bookmark our roundups. The best free game is the one you actually play."],
];

export function genericFaqsFor(rank, n = 8) {
  const start = (rank * 4 + 1) % GENERIC_FAQS.length;
  return [...GENERIC_FAQS.slice(start), ...GENERIC_FAQS.slice(0, start)].slice(0, Math.min(n, GENERIC_FAQS.length));
}

// ── Hand-authored deep-dive sections for the nine evergreen explainer/series posts ──
export const SPECIAL_EXTRA = {
  3: [
    ["Reading the Thursday rotation like a pro", "<p>Epic's weekly giveaway is announced on Thursdays and the game is claimable for seven days. The store shows both the current free game and next week's teaser. Experienced claimers build a two-minute weekly ritual: open the store, claim the current game, note next week's title, and check the coming banner for a hide-and-reveal where the game is a mystery until midnight. There is no such thing as too many free games — claim even the ones you will never install. Claimed games are permanently tied to your account and survive store revamps, launcher changes and replatforming.</p>"],
    ["Common mistakes Epic free-game claimers make", "<ul><li><strong>Waiting to decide.</strong> The free window is short. Claim it now; uninstall never has a timer.</li><li><strong>Using a second account to claim twice.</strong> That violates store terms and risks both accounts. Claim once on your own account.</li><li><strong>Ignoring the launcher-free route.</strong> You can claim in a browser — no launcher install required just to own the game.</li><li><strong>Assuming a giveaway game is low quality.</strong> Full-price games from major publishers appear every month. The price tag disappears; the game does not.</li></ul>"],
  ],
  8: [
    ["The seven routes, ranked by effort", "<p><strong>Zero effort:</strong> browser games — click and play. <strong>One minute:</strong> claiming a weekly giveaway. <strong>Five minutes:</strong> installing a free-to-play game from an official store. <strong>One evening:</strong> setting up an open-source game, especially on Linux. <strong>A weekend:</strong> a free trial to decide whether a paid game deserves your money. <strong>A subscription:</strong> Prime Gaming and Game Pass, if you already pay for Amazon or Xbox. <strong>A sale watch:</strong> wishlisting demos and free weekends for the paid games you actually want.</p>"],
    ["How to build a free-first library", "<p>Pick one route per session and stick to it for a week. Week one: claim every giveaway that expires. Week two: install one free-to-play game and stick with it. Week three: try one open-source project you have never heard of. Week four: look up whether your favourite paid game had a demo. Four weeks later you will own a real library, spend nothing, and have clear opinions. That is the whole method.</p>"],
  ],
  9: [
    ["The anatomy of a scam page, step by step", "<p>Fake free-game pages follow a script. They show a big download counter (\u201c1,234,567 downloads this week!\u201d), a countdown timer, glowing reviews with no profile links, and a download button larger than the actual game window. Some ask you to \u201cverify you are human\u201d with a survey that harvests email, phone number and credit-card details. Others push a \u201cfree installer\u201d that is actually adware bundling a hijacked browser. The page may even name the real game — the artwork is stolen from the official store, which is the point.</p>"],
    ["A permanent safety checklist", "<ol><li><strong>Domain first.</strong> The only safe domains are publisher domains and major stores. Everything else fails the test.</li><li><strong>Search the exact game plus publisher</strong> — never plus the word free. You will land on the official page or a review, not a trap.</li><li><strong>Check the URL for homoglyphs</strong> (rn replaced by m, zero replaced by o) — a classic clone trick.</li><li><strong>Never install browser extensions</strong> a game page asks for. Real games install nothing through the browser.</li><li><strong>If you entered credentials</strong>, change that password immediately and enable two-factor authentication everywhere.</li></ol>"],
  ],
  83: [
    ["How Steam structures free weekends", "<p>Steam free weekends are publisher-funded promotions, usually running Thursday to Monday around a sale. The game becomes fully playable for the weekend; saves usually persist, which means you can return to the paid game later and keep your progress. Publishers use them to re-introduce older titles, launch sibling editions, and pull new players into live games before a content drop. The free weekend page on Steam lists every active offer — check it on Thursday and again on Friday, because the list updates.</p>"],
    ["Turning weekends into a discount pipeline", "<p>When a game you tried during a free weekend is on sale inside the weekend window, buy it then. Steam discounts stack with the goodwill you just built, and you keep your save. If you missed the weekend, wishlist the game; Steam emails you the moment it goes on sale. Wishlisting three games you actually want beats impulse-buying ten. Freeweekends also pair well with family sharing: one owner in a household can share the library with family members, and free weekends let everyone try it first.</p>"],
  ],
  84: [
    ["How Prime Gaming claims actually work", "<p>Prime Gaming bundles rotate monthly and tie to your Amazon account. Games and loot are claimed on gaming.amazon.com, then linked to the store you play on — Riot, Blizzard, Rockstar, Epic, GOG and others each have a linking flow. Most monthly game claims are yours to keep as long as you keep your Prime subscription; the loot (skins, currency, packs) is usually yours permanently once redeemed. The linking step is where people get stuck: link your game accounts to Prime once, and each month's claim becomes one click.</p>"],
    ["Getting real value from Prime loot", "<p>Rank the freebies by permanence. Monthly game claims: play them or wishlist them — they are the headline value. In-game currency and skins: claim only for games you actively play; they clog inventories otherwise. Prime Day and Black Friday double-dips often stack game claims with Twitch drops — enable Twitch linking so watching a partner stream during a drop window adds extra loot automatically. And read the fine print each month: one month's claim might be a subscription you did not want; skip those and keep the games.</p>"],
  ],
  85: [
    ["GOG free games beyond the homepage", "<p>Beyond the front-page giveaways, GOG runs seasonal events (winter, summer), occasional mystery boxes, and the long-running <em>GOG Mystery Gift</em> program for newsletter subscribers. GOG also revives delisted games via community votes, and its \u201cgive away a game you own\u201d mechanic occasionally circulates free copies legitimately. GOG free games are DRM-free, which means the installer works offline forever, even if GOG shut down — no other major store can promise that. That ownership model is the reason GOG giveaways punch above their weight.</p>"],
    ["A claiming strategy for GOG", "<p>Make the GOG giveaway check part of an existing habit — Sunday evening library maintenance, for instance. Claim immediately when you see a free game: the claim window is days, not weeks, and missing it means paying full price. Install the good ones within a month; GOG installers never expire, so there is no rush, but your future self will thank you for a tidy library. And keep the offline installers for claimed games — backing them up is free and permanent.</p>"],
  ],
  87: [
    ["The five questions that expose pay-to-win", "<ol><li><strong>What does the store sell?</strong> Cosmetics-only is fair; power is not.</li><li><strong>Can free players earn the same items?</strong> Slower-but-possible is fair; never-possible is not.</li><li><strong>Do paying players win more in ranked?</strong> If high ranks are full of paying accounts, the game decides matches for you.</li><li><strong>Are strong units behind gacha pulls?</strong> Random paid power is pay-to-win by definition.</li><li><strong>What do the top players spend?</strong> Watch tournament players' accounts — if they never spend, the ceiling is fair.</li></ol>"],
    ["Paying for speed is not the same as paying to win", "<p>Many fair games sell acceleration: faster queue times, XP boosts, extra slots, earlier access to cosmetics for your grind. These tempt you but never decide the outcome of a match or the viability of a character's build. The mental model that keeps you safe: <em>convenience and expression are fair game for stores; outcomes are not.</em> If the purchase changes what you look like, you are fine. If it changes what happens in the win screen, walk away.</p>"],
  ],
  88: [
    ["Subscriptions vs one-time purchases in games", "<p>A third model sits beside free-to-play and freemium: subscriptions. World of Warcraft, Final Fantasy XIV and many MMOs charge a monthly fee. That is neither free-to-play nor freemium — it is a subscription, and it is honest about what it is. The trap to avoid is hybrid models: a game that is \u201cfree\u201d but gates the endgame behind a subscription, or a \u201cfree\u201d game whose battle pass is effectively mandatory to play competitively. Read what the asterisk says before you commit your time.</p>"],
    ["A field guide to store language", "<ul><li><strong>\u201cFree-to-play\u201d</strong> — full game free; store sells optional extras.</li><li><strong>\u201cFreemium\u201d</strong> — free tier with a premium upgrade.</li><li><strong>\u201cFree trial\u201d</strong> — time-limited or level-limited access to a paid game, e.g. FFXIV's free trial up to level 70.</li><li><strong>\u201cFree base game\u201d</strong> — core game free; expansions paid, e.g. The Sims 4.</li><li><strong>\u201cEarly access\u201d</strong> — paid now, unfinished. Not free, and not a bargain on goodwill alone.</li></ul>"],
  ],
  89: [
    ["Measuring your connection before you judge the games", "<p>Cloud gaming rises or falls on latency. Run a speed test to your service's nearest datacenter (GeForce Now shows your ping after a few minutes of play; Xbox Cloud and Boosteroid show it in settings). Under 20 ms is excellent, 20–45 ms is playable with wired ethernet, 45–80 ms is playable only for turn-based and single-player, and above 80 ms the stream will feel like it is fighting you. Wi-Fi 5 GHz with a clear line to the router, or ethernet, is the difference between \u201cmagic\u201d and \u201cfrustrating\u201d.</p>"],
    ["A realistic weekly cloud routine", "<p>Use cloud for three jobs: <strong>trying before buying</strong> — stream the demo or trial, then buy only if it sticks; <strong>couch co-op on the TV</strong> — a cheap Android TV box turns your living room into a console with no installs; <strong>travel laptops</strong> — a 2016 laptop with no GPU streams AAA games beautifully at 10+ Mbps. Avoid cloud for competitive ranked play, and avoid month-long subscriptions until you have measured your latency for a week. The free tier exists precisely so you never have to guess.</p>"],
  ],
};
