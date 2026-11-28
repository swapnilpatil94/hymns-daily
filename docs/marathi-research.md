# Marathi hymns: sources, rights and effort

Research date: 27 Nov 2026. Desk research only: no app code changed, no hymn text added. This is not legal advice.

> **Update, 28 Nov 2026:** the app support listed under "What the app would need" has since been built (font bundling, Marathi Verse of the Day, romanised search and store listing excluded). No Marathi hymn text is in the app yet; see `content/marathi/README.md`. The recommendation and open questions below still apply to releasing content.

## Recommendation: not yet

Do not put Marathi in the next release. A legally clean source exists, but nobody has checked that testers want it.

- **Found:** an 1878 Marathi hymnal, scanned by the US Library of Congress, with about 565 hymns. At least 18 of our 245 hymn entries appear to have a Marathi translation in it, so they could reuse our tunes.
- **Risk:** it is 1874 wording. Testers probably mean the songs sung today from *Upasana Sangeet*, whose current publisher reportedly treats the book as copyrighted.
- **Missing:** typed and proofread text, a reader's verdict, and answers to the legal questions below.

Three checks decide it:

1. **Reader check (about a week elapsed).** Ask 3 to 5 Marathi testers to read scan pages for 10 of the mapped hymns. Would they sing these words?
2. **Permission enquiry.** Write to Christi Sahitya Prasarak, Pune (see "Who could grant permission").
3. **Find the 1912 edition.** It is later than the 1878 book and still before the 1931 cutoff.

| Outcome | Decision |
|---|---|
| Readers accept the 1874 or 1912 wording | **Go**, as a small public-domain pilot (about 17 to 20 hymn texts with existing audio) |
| Publisher grants written commercial permission | **Go with permissions**, for the songs people know |
| Neither | Do not add Marathi hymns |

## Rule used to judge "public domain"

Keep the project's existing rule for Marathi: **printed by 1930, and every author, translator and arranger died by 1955**. Apply it to the exact printing the text is typed from.

- **India** ([Copyright Act 1957](https://www.wipo.int/wipolex/en/text/128097), text as amended to 1999): life plus 60 years (s.22). Anonymous (s.23) and posthumous (s.24) works: 60 years from publication. Compilations count as literary works (s.2(o)). In 2026, authors who died by 1965 are therefore out of copyright, subject to s.23 and s.24.
- **United States** ([Cornell chart](https://guides.library.cornell.edu/copyright/publicdomain)): works published before 1931 are public domain. Foreign works of 1931 to 1977 published without US formalities are public domain only if they were already free in India on 1 January 1996; otherwise they generally run 95 years from publication.
- **Trap:** a work can be free in India and still protected in the US. My inference: for post-1930 publications, an author who died in 1941 or later is likely still protected in the US.

## Candidate sources

"Maps" means a hymn in our `src/data/hymns.json` with an existing tune.

| # | Source | Rights reasoning | Approx. hymns | Maps | Confidence |
|---|---|---|---|---|---|
| A | *Sacred Songs*, 6th ed., Bombay 1878, reprint of the 5th ed. of 1874 (ed. S. B. Fairbank). [Scan](https://archive.org/details/sacredsongs00unse) | Printed before 1931. Main translator died 1865. Library of Congress states it is unaware of restrictions | 565 (about 150 in native metres) | 18 entries, 17 texts | PD: high for Ballantine's translations, medium for others. Usable scan: yes |
| B | *The Bulbul*, children's hymns, 1874, revised 1881 (ed. Mrs. Bissell). Described in [Memorial Papers](https://archive.org/details/memorialpapersof00amer) | Printed before 1931. Translators' death dates not found | 122 | 3 more entries | PD: medium. No scan found |
| C | *Sacred Songs* with tunes, 1855. Same description | Printed before 1931 | Not found | Likely many (English tunes) | PD: high. No scan found |
| D | *Sacred hymns*, 11th ed., Bombay Tract and Book Society, 1912. [Record](https://openlibrary.org/works/OL43550187W), OCLC 31339169 | US: free (before 1931). Each hymn's author still needs a death date | Not found | Unknown | Existence: high. PD per hymn: unchecked. No scan linked. A web page says this edition took the name *Upasana Sangeet* (seen only in a search summary) |
| E | Marathi sacred hymns, music edition, comp. E. R. Bissell, Poona, 1930, staff notation. [Listing](http://www.madolu.com/mc/Apac_lohres.html) | US: free as a 1930 publication. Compiler's and arrangers' death dates unknown, so fails our rule for now | 682 | Probably many (Marathi and European tunes) | Low to medium: search summary only, page not readable. No scan found |
| F | Narayan Vaman Tilak (died 1919), *Abhangānjali*, [first published 1919](https://openlibrary.org/works/OL36928712W) | Passes the rule, if typed from a pre-1931 printing | "Over a hundred" | None expected (abhang and ovi metres) | PD: high. No scan found |
| G | *Gayanamrit*, K. R. Sangale, 1867, enlarged 1870 and 1876 | Printed before 1931; death date not found | About 130 | None expected (my inference: original Marathi poet) | PD: medium. No scan found |
| H | *Hymns for Divine Worship*, 1854 edition (reprinted 1858, 1865) | Printed before 1931; mostly Ballantine | 336 | Probably overlaps A | PD: high. No scan found |
| I | *Bhajananchi paddhati*, 1841. [Scan](https://archive.org/details/bhajanancipaddha00unse) | Printed before 1931 | A handful, with prayers | None | PD: high. Little value |

### Not hymns, but useful: Verse of the Day

The Marathi [Indian Revised Version Bible](https://ebible.org/mar/copyright.htm) is © 2017, 2019 Bridge Connectivity Solutions under **CC BY-SA 4.0**: commercial use allowed with attribution, changes marked, and adaptations shared alike. Confidence: high.

No openly licensed Marathi **hymn** collection permitting commercial use was found.

### Do not use

| Source | Why |
|---|---|
| [GeetRatna](https://geetratna.github.io/) | "All rights reserved"; non-commercial project |
| [marathibible.wordpress.com hymns page](https://marathibible.wordpress.com/more-resources/marathi-hymns/) | All rights reserved |
| sdahymnalsongs.com and similar lyric sites | No licence seen |
| Ecclesia Music posts, Scribd uploads | Non-commercial licences |
| Current *Upasana Sangeet* printings, YouTube lyrics | Copyright claimed or unclear |
| Tilak, *Bhakti-niranjana*, 1950 ([scan record](https://archive.org/details/bhaktiniranjanaf0000tila)) | If first published in 1950: free in India after 2010, but likely restored in the US |

## Tune mapping for source A (and B)

The [1882 Memorial Papers](https://archive.org/details/memorialpapersof00amer) list translated hymns by English original, with Marathi hymn number and translator, and say the translations kept English metres for English tunes. In the 1878 scan, the translated hymns I viewed carry an English heading and a metre mark; native-tune hymns are marked "Hindu M."

"Seen" = I checked the heading in the scan. "Index" = from the 1882 list only (read from OCR by an automated reader).

| App no. | App title (tune) | 1878 no. | Translator | Check |
|---|---|---|---|---|
| 8 | All Hail The Power Of Jesus' Name (Coronation) | 129 (index also lists 130) | Ballantine | Seen, C.M.; check line repeat |
| 10 | All Praise To Thee, My God, This Night (Tallis Canon) | 427 | Ballantine | Index |
| 25 | Awake, My Soul, And With The Sun (Old 100th) | 423 | Ballantine | Seen, L.M. fits |
| 34 | Blest Be The Tie That Binds (Boylston) | 385 | Ballantine | Seen, metre not checked |
| 41, 42 | Christ The Lord Is Risen Today (Llanfair; Orientis Partibus) | 92 | Ballantine | Index; check Alleluias |
| 45 | Come Thou Fount Of Every Blessing (Nettleton) | 149 | Ballantine | Index |
| 64 | Glorious Things of Thee are Spoken (Austria) | 504 | Ballantine | Index |
| 65 | Go To Dark Gethsemane (Petra) | 76 | Ballantine | Index |
| 72 | Hark the Glad Sound (Chesterfield) | 65 | Ballantine | Index |
| 77 | He Leadeth Me | 334 | Mrs. Bissell | Index |
| 80 | Holy Ghost, with Light Divine (Canterbury) | 164 | Ballantine | Index |
| 85 | How Firm A Foundation (Foundation) | 355 | Ballantine | Seen, 11s fits |
| 96 | I'm But A Stranger Here (St Edmund) | 351 | Ballantine | Seen (subject heading), 6,4 fits |
| 124 | Lo! He Comes With Clouds Descending (Helmsley) | 536 | Ballantine | Index |
| 139 | My Faith Looks Up To Thee (Olivet) | 137 | Ballantine | Seen, 6,4 fits |
| 144 | Nearer, My God, To Thee (Bethany) | 391 | Ballantine | Index |
| 163 | O That The Lord Would Guide My Ways (Evan) | 350 | Not identified | Seen, C.M. fits |
| 73 | Hark! The Herald Angels Sing (Mendelssohn) | Bulbul 127 | Mrs. Bissell | Index, source B |
| 92 | I Need Thee Every Hour | Bulbul 129 | Mrs. H. J. Bruce | Index, source B |
| 138 | More Love to Thee | Bulbul 159 | Mrs. H. J. Bruce | Index, source B |

- **Strictly clear today:** the 16 entries (15 texts) credited to Ballantine. A later editor may have revised them; Fairbank (died 1898) edited the 1874 edition.
- **18 is a floor.** Hymn 163 is in the scan but I found no entry for it in the index, and the scan's OCR is too poor to search the English headings. A page-by-page pass would likely find more.
- **Metre fit is not singability.** Each text must be sung against its ABC tune before audio is offered.
- **Native-tune hymns** have no audio in the app; they would be text only.
- The scan ends with a separately numbered "Select Hymns" appendix. Its date and authors are unchecked; leave it out.

## Translators and authors: death dates

| Person | Died | Basis |
|---|---|---|
| Henry Ballantine | 9 Nov 1865 | Memorial Papers; [Christian History Institute](https://christianhistoryinstitute.org/dailystory/permalink/ballantine-mastered-marathi-to-preach-christ-in-india) |
| Samuel B. Fairbank | 31 May 1898 | [Wikipedia](https://en.wikipedia.org/wiki/Samuel_B._Fairbank) |
| Narayan Vaman Tilak | 9 May 1919 | [BU biography](https://www.bu.edu/missiology/missionary-biography/t-u-v/tilak-narayan-vaman-1862-1919) and others |
| Lakshmibai Tilak | 1936 | Wikipedia (search summary) |
| Krishnaji Ratnaji Sangale (main original-hymn poet in A) | Not found | Adult convert in 1859 |
| Mrs. Bissell, Mrs. H. J. Bruce, Sidoba Misal, Anand M. Sangale, Vishnu Bhaskar | Not found | Credited by 1874 to 1881 |
| E. R. Bissell (source E) | Not found | An Emily R. Bissell served in India from 1914; that they are the same person is unconfirmed |
| Hari Govind Kelkar (hymns printed 1883 to 1884) | Not found | marathibible page |
| Devdatta N. Tilak | Not verified | Published his father's work in 1950 |

People credited in 1874 were very probably dead by 1955, but that is an inference. Under our rule their hymns wait for a death year.

## Who could grant permission

| Party | Role | Note |
|---|---|---|
| Christi Sahitya Prasarak, Pune | Publisher of the current printed *Upasana Sangeet* | Per a reader-site author's comment, which also calls the book copyrighted and names a contact. No address verified |
| Living songwriters or their heirs | Newer songs | The publisher may not own every song; ask for a list with owners |
| Upasana Sangeet committee or Mandal, if it still exists | Possible compilation owner | Anecdotal mention only |
| GeetRatna's curator | Possible research help | Not shown to own the old hymns |

Ask in writing for: the exact songs; proof they own them; worldwide use in an app with ads and a paid ad removal; offline bundling; text and tune or audio rights separately; term and revocation; credit wording; fee.

## What the app would need

### Current behaviour that breaks with Devanagari

| Where | Problem |
|---|---|
| `src/lib/text.ts` `normalize` | Removes everything except a-z and 0-9. A Marathi query becomes empty and `search` returns **every** hymn |
| `src/lib/text.ts` `formatVerse`, `verseLines` | Newlines are collapsed and lines split only before A-Z, so a Marathi verse renders as one block |
| `src/lib/search.ts` `azLetter`, `src/ui/HymnList.tsx` | Latin-only A to Z index |
| `src/data/hymns.ts`, `src/types.ts` | One global list and index; `abcFile` is required |
| `src/index.css` | Latin font subsets only. `letter-spacing` breaks the Devanagari headline; synthetic italics and the `.preview::first-letter` drop cap render badly |
| `public/abc/*.abc` | All 245 files carry lyric lines, so "Show music" would print English words under a Marathi hymn |

### Changes and effort

Estimates are for one developer who knows the code.

| Work | Detail | Days |
|---|---|---|
| Data | `src/data/hymns.mr.json` with explicit line breaks, source, source number, translator, death year, print year, optional tune file. Marathi ids from 1001 so saved favourites (stored as numbers) do not collide. Per-language lists, categories, Hymn of the Day pool, alternative tunes | 1.5 |
| Search | Keep `\p{L}\p{M}\p{N}`; normalise Unicode, nukta and zero-width joiners; fold short and long vowels and old-style anusvara; accept Devanagari digits. Replace or hide A to Z. Tests | 1 |
| Typography | `@fontsource/noto-serif-devanagari` (OFL): about 51 to 55 KB per weight, about 160 KB for three. `:lang(mr)` rules for spacing, italics, drop cap, line height. Devanagari verse numbers instead of Roman. About credits | 1 |
| Language switch | `settings.language` in `types.ts` and `store.ts` `sanitize`; set `<html lang>`; small string table for about 60 to 80 strings across `App.tsx`, `src/ui/*`, `reminder.ts`; share text; first-run choice | 1.5 |
| Music | Strip `w:` and `W:` lines and translate or hide titles for Marathi sheet music; hide the player when there is no tune | 0.5 |
| Tests and device check | `tests/content.test.ts` (expects 245), clearance test for Marathi records, search tests, low-end Android rendering | 1 |
| **Code subtotal** | | **about 6.5** |
| Optional: Marathi Verse of the Day | 147 references from IRV, book names, CC BY-SA credit | 0.5 to 1 |
| Optional: romanised search ("yeshu") | Stored transliterations of titles and first lines | 1 |
| Optional: Marathi store listing | Text and screenshots | 0.5 |

Content is separate and likely the larger job. Assume manual typing from the scan (my estimate: 30 minutes typing plus 20 minutes proofreading by a Marathi reader per hymn). Twenty hymns take about 2 to 3 days; all 565 take about 60 working days.

## Open legal questions

1. Confirm that India's 1991 extension from 50 to 60 years did not revive expired works, and how s.79 treats pre-1958 works. I did not read the amendment or s.79 verbatim, nor check amendments after 1999.
2. Is "printed in the 1870s, contributor adult then" enough when no death date exists, or do we keep to documented dates only?
3. Can text found in a modern *Upasana Sangeet* be shipped if it matches an old printing? Safest practice: type only from the old scan, because later revisions and selection may carry new copyright.
4. For 1931 to 1977 publications, confirm US restoration case by case (the Copyright Office circular could not be read; the US rows above rest on Cornell's chart).
5. Indian moral rights (s.57): what credit or integrity duties apply to old translations, for example if spelling is modernised?
6. Do the scan host's or Library of Congress's terms limit commercial reuse of text typed from the scan?
7. CC BY-SA 4.0 in a paid, ad-supported app: confirm that bundling unchanged verses does not extend share-alike beyond them.
8. If a publisher grants permission, can it show a chain of title for each song and tune, and will it warrant it?

## Limits of this research

- Not found: a scan of sources B to H, a Marathi hymnbook under an open licence, publisher contact details, the death dates marked above.
- Most pages were read by an automated reader. I looked at selected pages of the 1878 scan myself.
- HathiTrust, WorldCat and physical collections in India were not searched properly; Hymnary searches failed. Try them for the 1912 and 1930 books, along with the library holding OCLC 31339169.
- A Marathi page on the hymnal's history now redirects to an unrelated domain and was not opened.
