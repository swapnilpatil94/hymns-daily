# Typing Marathi hymns / मराठी गीते टाइप करणे

One file per hymn, named by its number in the 1878 book. Any text editor works, and a file can be sent to a volunteer by email or chat.

## For the typist

1. Open the scan link at the top of the file and find the hymn number.
2. Write the heading after `title:`.
3. Under `[verse]`, type one line of the hymn per line. If the book wraps a long line, join it. Add another `[verse]` for each verse.
4. If there is a refrain (marked ध्रु०), type it once under `[refrain]`.
5. Keep the old spelling exactly as printed. Do not copy from websites or newer books.

## टाइप करणाऱ्यासाठी

1. फाइलच्या वरच्या भागातील स्कॅनची लिंक उघडा आणि गीत क्रमांक शोधा.
2. `title:` नंतर गीताचे शीर्षक लिहा.
3. `[verse]` खाली गीताची एक ओळ एका ओळीत टाइप करा. पुस्तकात लांब ओळ दोन ओळींत गेली असल्यास ती जोडा. प्रत्येक कडव्यासाठी नवीन `[verse]` लिहा.
4. ध्रुवपद (ध्रु०) असल्यास ते `[refrain]` खाली एकदाच टाइप करा.
5. जुने शुद्धलेखन छापल्याप्रमाणेच ठेवा. वेबसाइट किंवा नवीन पुस्तकातून मजकूर घेऊ नका.

## For the proofreader

A different person compares every line with the scan, then writes their initials after `proofread_by:`.

## Add the hymns to the app

```bash
npm run marathi:import
```

It lists what is still needed for each file, flags lines whose syllable count looks wrong, and adds the finished hymns to the app. A syllable warning is a reason to look at the scan again, not to change the printed words.
