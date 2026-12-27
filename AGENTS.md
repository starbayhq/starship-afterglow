# Working on Starship Afterglow

## Commit messages

Write every commit as `type(scope): summary`.

- **Type:** `feat`, `fix`, `docs`, `test`, `perf`, `refactor` or `chore`, for the main purpose of the change.
- **Scope:** the subject the change is about, in lowercase and usually one word. Common ones here are `wallpapers`, `intros`, `palette`, `editor`, `terminal`, `picker`, `install`, `guide` and `branding`. Reuse one before adding another. Don't use file names or issue numbers.
- Leave the scope out only when the change covers the whole repo or no single subject fits.
- **Summary:** start with a lowercase imperative verb, such as `add`, `record` or `remove`. Be specific and concise. Keep the case of names and acronyms, and don't end with a period.
- When the reason isn't obvious, explain it in a body after a blank line.

Examples:

- `feat(wallpapers): render Green Hour in lossless 8K`
- `fix(intros): keep the engine glow in sync with the Raptor ignition`
- `test(install): check that a linked theme folder is left alone`
- `docs(guide): explain why a selection uses two greens`
