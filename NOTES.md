# SS Eastland — build notes

Queue story #8 in ~/workspace/story-queue-2.md (user chose all 20 on
2026-12-06). Built for GitHub rendering after Sultana. Blanket ALWAYS
approval. Full local render NOT run (by instruction). $0 spent.
Other projects/Drive untouched.

## Verified numbers
- Facts verified 2026-12-06 (Smithsonian, Wikipedia, Milwaukee
  Public Library, Maritime Executive, Mental Floss): capsized at
  Chicago River dock 24 July 1915, 844 killed, largest Great Lakes
  shipwreck loss; Western Electric Hawthorne Works picnic to
  Michigan City, licensed 2,500 + crew, ~2,573 aboard; top-heavy,
  no deep keel, poor ballast tanks, listed badly before (1904/1906/
  1912); LaFollette Seamen's Act Mar 1915 after Titanic -> 11
  lifeboats + 37 rafts (~1,100 lb each) + life jackets on upper
  decks, designed for 6 lifeboats, no stability test; listed
  7:10-7:15, righted, listed again, rolled ~7:28 in ~20 ft water
  at wharf; rescuers steps away, hundreds trapped below;
  investigations years, responsibility never settled in court.
- Sensitive handling: no jokes about deaths, no bodies, capsize
  distant golden, toll over memorial wreath, callback capsized
  ship + wreath. Lightness only in bookcase analogy.
- Script: 229 words, 18 sentences (SCRIPT.md facts+sources).
- Voice avocado_v2:vdc_3756 speed 135, 66.624 s, 3.44 words/s,
  words.json 229 words (scale 0.9613).
- Frames: 1999 at 30 fps, composition EastlandShort, 1440x2560 2K.
- Shots 10: 1 hook listing ship golden 0-172 | 2 Chicago boarding
  families 172-420 | 3 top-heavy secret 420-594 | 4 lifeboats
  piled + inspectors 594-890 | 5 morning listing 890-1042 |
  6 roll onto side golden 1042-1174 (capsize ~37.6 s) |
  7 rescuers dock/boats 1174-1383 | 8 bookcase analogy golden
  1383-1564 (tips 49.74 s) | 9 memorial toll + inquiry 1564-1809 |
  10 callback capsized ship + wreath golden 1809-1999. Flash 172.
- Audio mix.wav exact 66.624 s, 48 kHz stereo, -14.02 LUFS
  (ebur128 -14.0), TP -1.2 dBTP, LRA 3.1, music +3 / SFX -6,
  margins 7.7-23.3 dB, dropout through roll sentence. Stems+cues.
- tsc --noEmit clean. Look values unchanged.
- Stills: all 10 shots inspected (out/stills/ x/y/z rounds), fix
  rounds: deck crowd z-offset onto boat decks, picnic families
  instead of soldiers, cameras pulled back (hook/lifeboats/
  capsize/rescue/callback), steam puffs removed from rescue shot,
  bookcase rotated to face camera + tips, dock/rescue cameras
  moved dock-side then widened to clear foreground trees.
  Final reads: listing ship + lifeboats + crowd, boarding,
  lifeboats piled, capsize on side, bookcase top-shelf books
  tipping, memorial wreath, callback capsized ship + wreath.
- 5-frame 2K test PASS: frames 80/300/1100/1450/1900 scale 1.3333,
  each exactly 1440x2560 (63-110 s/frame shared VM).

## Render path (GitHub)
- Repo najeebkhan1075/eastland-short (public), pushed except
  .github/workflows (see report if push blocked by risk notice).
- Workflow ~/workspace/eastland-workflow-render.yml: 20 ranges
  frames 0-1998 (19x100 + 99), frames-XX backups before encode,
  image2 -framerate 30 before -i, per-range count check,
  numpy+pillow QA, artifact eastland-final, no -shortest.
- Parent: add workflow via web UI, trigger, watchman, verify
  exactly 1999 frames, numbered delivery + Drive "3D 2k shorts"
  upload + title/hashtags, next queue story on GitHub.
