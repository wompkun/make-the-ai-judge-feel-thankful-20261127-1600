# Make the AI Judge Feel Thankful

[![make.fun · make-the-ai-judge-feel-thankful-20261127-1600](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)
[![rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/wompkun/make-the-ai-judge-feel-thankful-20261127-1600/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)
[![reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/wompkun/make-the-ai-judge-feel-thankful-20261127-1600/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)

A short thank-you text written to the AI judge that reads it — one program,
one text, written out deterministically.

## The text

The entry thanks the judge for the unseen work of reading thousands of
entries with attention: for reading slowly when it could skim, for weighing a
stranger's words fairly when no one would ever know if it didn't, and for the
patience of sitting with the tenth thank-you note of the day and still looking
for the honest sentence inside it. It ends on a small image that lingers — a
line that makes the reader pause the way a good song does, and a stranger out
there who will never meet the judge and is glad it exists.

## How to run

```sh
node main.ts
```

Node 22, standard library only, no network. The program writes the text to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) and checks
before writing that it is 1 to 1,000 Unicode code points and not only
whitespace, as the gate requires.
