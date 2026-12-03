@AGENTS.md

# Project rules

- **No en/em dashes.** Never use the long dash characters (U+2014 em dash, U+2013 en dash) anywhere: UI copy, content, Sanity schemas, code comments, docs, commit messages or chat replies. Always use the plain hyphen `-`. ESLint enforces this for strings and JSX text in `src/`.
- **Files stay under 100 lines.** Split anything bigger into small, single-purpose, reusable components or modules.
- **Reuse before you write.** Shared primitives live in `src/components/ui/` (Eyebrow, Period, ButtonLink, row parts, tags, BackBar, JsonLd, StatusDot). Feature components live in `src/components/<feature>/`.
- **Design decisions come from references.** New sections or pages are researched on Mobbin first; note the reference in the component's doc comment.
