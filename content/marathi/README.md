# Adding Marathi hymns

The app code is ready. Settings already offers the Marathi interface; Marathi mode lists Marathi hymns as soon as `src/data/hymns.mr.json` holds at least one cleared hymn.

## Type one hymn

Open the file for that hymn in [`typing/`](typing/README.md), type it from the [1878 scan](https://archive.org/details/sacredsongs00unse), have a second Marathi reader proofread it, then run `npm run marathi:import`. A hymn ships as text only until someone has sung it to the English tune (`tune_checked`).

`drafts.json` holds the source and translator details for each record. The importer combines them with the typing files and writes `src/data/hymns.mr.json`.

## Clearance rule (enforced by the tests)

Printed in 1930 or earlier, and every author and translator listed in `contributors` died in 1955 or earlier. The translator credit below comes from an 1882 mission index; check it against the scan where possible. If a printing shows another translator or reviser, add them. See `docs/marathi-research.md` for the open legal questions.

## First batch (16 records, 15 texts)

| `n` | 1878 no. | English hymn (tune) | Scan |
|---|---|---|---|
| 1 | 65 | 72. Hark the Glad Sound | find by number |
| 2 | 76 | 65. Go To Dark Gethsemane | find by number |
| 3 | 92 | 41. Christ The Lord Is Risen Today (Lyra) | [open](https://archive.org/details/sacredsongs00unse/page/n55/mode/2up) (nearby page) |
| 4 | 92 | 42. Christ The Lord Is Risen Today (Lyra) | [open](https://archive.org/details/sacredsongs00unse/page/n55/mode/2up) (nearby page) |
| 5 | 129 | 8. All Hail The Power Of Jesus' Name | [open](https://archive.org/details/sacredsongs00unse/page/n67/mode/2up) |
| 6 | 137 | 139. My Faith Looks Up To Thee | [open](https://archive.org/details/sacredsongs00unse/page/n69/mode/2up) |
| 7 | 149 | 45. Come Thou Fount Of Every Blessing | [open](https://archive.org/details/sacredsongs00unse/page/n74/mode/2up) (nearby page) |
| 8 | 164 | 80. Holy Ghost, with Light Divine | [open](https://archive.org/details/sacredsongs00unse/page/n80/mode/2up) (nearby page) |
| 9 | 351 | 96. I'm But A Stranger Here | [open](https://archive.org/details/sacredsongs00unse/page/n135/mode/2up) |
| 10 | 355 | 85. How Firm A Foundation | [open](https://archive.org/details/sacredsongs00unse/page/n137/mode/2up) |
| 11 | 385 | 34. Blest Be The Tie That Binds | [open](https://archive.org/details/sacredsongs00unse/page/n147/mode/2up) |
| 12 | 391 | 144. Nearer, My God, To Thee | [open](https://archive.org/details/sacredsongs00unse/page/n150/mode/2up) (nearby page) |
| 13 | 423 | 25. Awake, My Soul, And With The Sun | [open](https://archive.org/details/sacredsongs00unse/page/n159/mode/2up) |
| 14 | 427 | 10. All Praise To Thee, My God, This Night | [open](https://archive.org/details/sacredsongs00unse/page/n161/mode/2up) (nearby page) |
| 15 | 504 | 64. Glorious Things of Thee are Spoken | find by number |
| 16 | 536 | 124. Lo! He Comes With Clouds Descending | find by number |

Records 3 and 4 hold the same text set to two tunes: type it once and copy it.
