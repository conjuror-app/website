# Conjuror website

Product website for [Conjuror](https://github.com/conjuror-app/conjuror), built with Hugo.

```sh
hugo server
```

The generated site is written to `public/` by `hugo --minify`.

## Familiar

The launcher demo uses local sample data in `data/home.yaml`. Each mode links to an answer in the manual. Its `guide` value is the ID of a level-two heading in `content/docs.md`.

To add a help answer, write a level-two section in `content/docs.md` and add its heading ID and question to a group in `data/help.yaml`. Keep existing heading IDs stable for links into the manual. Hugo checks that each section has one matching question. Use level-three headings within an answer.

## Changelog

The app repository's `CHANGELOG.md` is the source of truth. To publish its released versions on the website, run:

```sh
./scripts/sync-changelog.sh
```

The script reads `../conjuror/CHANGELOG.md` by default, omits the `Unreleased` section, and updates `content/changelog.md`. Pass a different source path as its first argument when needed.

## Download release

The download buttons link directly to the app ZIP. When publishing a new alpha, update `params.downloadURL`, `params.releaseURL`, and `params.releaseName` in `hugo.yaml` together. Use the app archive, not the `.dSYM.zip` debug symbols. Alpha releases are prereleases, so GitHub’s `/releases/latest` shortcut does not select them.

Releases are published in `conjuror-app/conjuror`. Source tags use `1.0.0-alpha.N`,
while archive filenames can use `1.0-alpha.N`; copy the exact asset URL from the
release instead of deriving the filename from its tag.
