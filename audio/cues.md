# Sultana Steamboat - soundtrack cue sheet

All sound is original: synthesized in numpy/scipy by `sfx_gen.py` / `instruments.py`, placed by `sfx.py` / `music.py`, mixed by `mix.py`.
Voice = `voice/voice.wav`, gain only (no EQ, no compression, no pitch).

## Files
| file | content |
|---|---|
| `mix.wav` | final mix, 48 kHz, stereo, 24-bit, 3,197,962 samples = 66.624 s |
| `stem_voice.wav` / `stem_music.wav` / `stem_sfx.wav` | stems at mix gain (they sum to the mix before the master limiter) |

## Master loudness (own BS.1770-4 meter)
- Integrated **-14.0 LUFS**, true peak **-1.2 dBTP**, LRA 3.1 LU, max momentary -8.3 LUFS, max short-term -11.8 LUFS
- Stems: voice -13.8 LUFS, music -24.3 LUFS, sfx -32.1 LUFS (voice gain +7.14 dB, same gain on every stem)
- Master limiter (4x oversampled look-ahead, ceiling -1.2 dBTP): max gain reduction 4.19 dB, active (>0.1 dB) on 18.12 % of samples, >0.5 dB on 8.37 %

ffmpeg ebur128 cross-check:
```
Summary:
  Integrated loudness:
    I:         -14.0 LUFS
    Threshold: -24.2 LUFS
  Loudness range:
    LRA:         3.1 LU
    Threshold: -34.2 LUFS
    LRA low:   -15.8 LUFS
    LRA high:  -12.7 LUFS
  True peak:
    Peak:       -1.2 dBFS
```

## Voice on top: per-section loudness (LUFS, integrated per stem, at mix gain)
bed = music + sfx. margin = voice - bed (integrated over the section). speech median / p10 = median and 10th percentile of the 400 ms momentary margin (voice - bed) over windows centred on spoken words.

| section (shots) | time s | voice | music | sfx | bed | margin LU | speech median LU | speech p10 LU |
|---|---|---|---|---|---|---|---|---|
| hook | 0.00-5.73 | -12.8 | -22.3 | -42.9 | -22.2 | 9.5 | 10.9 | 5.7 |
| setting | 5.73-14.00 | -14.1 | -24.6 | -31.0 | -24.1 | 10.0 | 8.7 | 4.0 |
| action | 14.00-34.72 | -13.5 | -23.8 | -35.7 | -24.1 | 10.7 | 12.7 | 4.6 |
| burst (dropout) | 34.72-39.12 | -13.3 | -23.0 | -25.6 | -21.1 | 7.7 | 8.2 | 1.0 |
| return | 39.12-49.74 | -13.5 | -25.5 | -35.8 | -25.1 | 11.6 | 11.2 | 6.2 |
| bowl | 49.74-52.15 | -13.2 | -24.7 | -30.5 | -23.7 | 10.5 | 9.1 | 4.8 |
| consequence | 52.15-60.30 | -15.4 | -25.9 | -42.8 | -25.9 | 10.5 | 11.1 | 4.5 |
| callback | 60.30-66.62 | -15.2 | -38.0 | -39.0 | -38.5 | 23.3 | 27.3 | 13.3 |

## Music map (original march, Bb major, 120 bpm: quarter note = footfall)
Music target per section, LU under the voice (after a -3 dB speech duck keyed from words.json): hook -9.5, setting -10.5, action -10.0, return -12.0, bowl -11.5, consequence -10.5, callback -11.0. Applied section gains (dB): hook -12.1, setting -10.2, action -7.5, return -10.2, bowl -8.8, consequence -11.6, callback +30.6, dropout -7.5.

Rides (music only, dB): 5.90-6.50 s -3.0, 23.70-24.30 s -4.0, 58.20-59.10 s -3.0 - so quiet sentence-final words stay on top and the band blooms in the gaps after them.

| time s | frame | music |
|---|---|---|
| 0.00 | 0 | hook: theme A1-A2 tutti, 7 whistlers, tuba/after-beats/snare; snare fill 3.0-3.95 under 'killed eight people.' |
| 6.90 | 207 | setting: theme A1-A2 light (glock + fife, tuba on 1/3, horns on 2/4, light snare) |
| 8.40 | 252 | full band: theme A3-A4 (cymbal) under the great vat holding thousands of barrels of porter |
| 16.00 | 480 | action: soft oompah as Crick watches the hoop, snare roll crescendo into the dead stop |
| 18.10 | 543 | DEAD STOP on the burst - music silent through the burst, the wave and the deadpan |
| 42.35 | 1270 | warm return: pad Bb - Eb/Bb - Bb - F7, soft low brass, vibes on 'Luckily, the brewery survived...' |
| 54.50 | 1635 | balloon: music-box theme A1 over the balloon analogy |
| 57.00 | 1710 | consequence: march returns soft, 6 whistlers, theme A1-A2 |
| 63.40 | 1902 | callback: relaxed swung version, laid-back vibes melody, walking pizzicato bass, brushes |
| 67.20 | 2016 | final Bb chord on 'drowned in beer', rings out, faded to silence at 67.60 |

## SFX events
Level convention: every EVENT has a naive level (LU vs the voice stem, as the event's max momentary loudness); applied = naive - 6 dB (standard mix rule) + distance/intensity offsets. BEDS are integrated loudness, not reduced. 'mix LUFS' = the event's max momentary loudness in the final mix (voice stem = -13.8 LUFS integrated).

| # | time s | frame | cue | what | naive LU | applied LU | mix LUFS | pan |
|---|---|---|---|---|---|---|---|---|
| 1 | 0.000 | 0.0 | amb_farm (bed, integrated) | South Carolina farm air: breeze, birds, distant chickens (hook-bomber) | -29 | -29.0 | -42.8 | +0.00 |
| 2 | 5.729 | 171.9 | family_murmur | Gregg family at home: soft murmur of voices in the garden | -10 | -16.0 | -30.0 | +0.00 |
| 3 | 22.968 | 689.0 | doors_smash | bomb smashes through the bomb-bay doors: tearing rush | -5 | -11.0 | -24.8 | +0.00 |
| 4 | 27.427 | 822.8 | warning_clank | warning light: bomb harness loose, metal clank in the bay | -7 | -13.0 | -26.8 | +0.00 |
| 5 | 34.000 | 1020.0 | fall_whistle | the bomb falls fifteen thousand feet: descending whoosh | -6 | -12.0 | -25.8 | +0.00 |
| 6 | 34.722 | 1041.7 | amb_blast (bed, integrated) | explosion rumble bed through impact and wreckage (impact-deadpan) | -18 | -18.0 | -31.8 | +0.00 |
| 7 | 35.200 | 1056.0 | release_clank | emergency release grabbed: heavy metal clank + rattle | -3 | -9.0 | -22.8 | +0.00 |
| 8 | 37.600 | 1128.0 | exploded_hit | conventional explosives detonate: clang + debris thud | -6 | -12.0 | -25.8 | +0.00 |
| 9 | 37.600 | 1128.0 | impact_boom | IMPACT: conventional explosives detonate in the garden — deep boom, then quiet | -4 | -10.0 | -23.8 | +0.00 |
| 10 | 38.200 | 1146.0 | house_wreck | house knocked off its foundation: earth thuds + timber + dust whoosh | -5 | -11.0 | -24.8 | +0.00 |
| 11 | 39.124 | 1173.7 | amb_farm2 (bed, integrated) | quiet farm returns: faint birds (deadpan-analogy-callback) | -30 | -30.0 | -43.8 | +0.00 |
| 12 | 39.124 | 1173.7 | cat_bell | even the cat survived: one soft little bell clink | -16 | -22.0 | -35.8 | +0.20 |
| 13 | 42.046 | 1261.4 | chickens_gone | their chickens did not: hushed murmur, feathers settling | -13 | -19.0 | -33.1 | +0.00 |
| 14 | 42.246 | 1267.4 | groans | a few quiet groans from the family on 'Unluckily...' | -14 | -20.0 | -34.1 | +0.00 |
| 15 | 46.106 | 1383.2 | hands_strain | squeezing empty hands: soft strain whoosh | -10 | -16.0 | -29.8 | +0.00 |
| 16 | 46.106 | 1383.2 | squeeze_creak | a nuclear bomb squeezes its core: low creak + rumble | -9 | -15.0 | -28.8 | +0.00 |
| 17 | 49.739 | 1492.2 | empty_swell | without the core: breathy swelling of empty hands | -10 | -16.0 | -29.8 | +0.00 |
| 18 | 49.740 | 1492.2 | empty_pop | EMPTY: hands close on nothing — soft pop + thump | -5 | -11.0 | -24.8 | +0.00 |
| 19 | 52.148 | 1564.4 | survived_clank | all six survived: relieved metal clanks of clearing debris | -11 | -17.0 | -30.8 | +0.00 |
| 20 | 60.297 | 1808.9 | crater_steps | the crater today: quiet footsteps as visitors pass | -16 | -22.0 | -35.8 | +0.00 |
| 21 | 61.097 | 1832.9 | theatre_step | quiet footstep 2/3 by the crater | -16 | -22.0 | -35.8 | +0.20 |
| 22 | 61.897 | 1856.9 | theatre_step | quiet footstep 3/3 by the crater | -16 | -22.0 | -35.8 | +0.00 |
| 23 | 65.724 | 1971.7 | final_chime | soft triangle chime on the final chord | -12 | -18.0 | -31.8 | +0.30 |
