# Adding Marathi hymns

The app code is ready. The Marathi language switch appears in Settings as soon as `src/data/hymns.mr.json` holds at least one cleared hymn.

## Type one hymn

1. Pick a row below and open the [1878 scan](https://archive.org/details/sacredsongs00unse). The printed hymn number is above each hymn.
2. In `drafts.json`, fill in that record. Type **only from the scan**, never from a modern book or website.
   - `title`: the Marathi heading printed over the hymn.
   - `verses`: one list per verse, one string per printed line. Leave out verse numbers.
   - `refrain`: the repeated lines, or `[]`.
   - Use `।` and `॥` for dandas, not `|`.
3. A second Marathi reader compares it with the scan and puts their initials in `proofreadBy`.
4. Someone sings it against the English tune. If it fits, set `tuneChecked` to `true`; otherwise it ships as text only.
5. Move the record into `src/data/hymns.mr.json` and run `npm test`. It lists anything that stops the record shipping.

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
