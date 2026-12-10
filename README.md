# CyberTrace

## Live app and project guide

- [Open the published Vercel app](https://cybertrace-navy.vercel.app/)
- [Download the Word project report](./docs/project-report.docx?raw=true)


An educational, local evidence journal. Use a trusted device and evidence copies you are authorized to handle. Select a file up to 16 MiB, add a handling note, and calculate its SHA-256 digest. The journal holds up to 30 entries in memory and can export a JSON copy. Filename omission is on by default; your notes and file fingerprints are still included in the download.

Run `python3 -m http.server 8000`, then open `http://localhost:8000/`. Select **Load fictional example** to hash the literal bytes `abc`, whose SHA-256 is `ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad`. Export the journal to see its schema.

No uploads, persistent storage, immutable log, identity verification or certified chain of custody. The timestamp comes from the browser clock; independently verify records for formal use. Reload clears the current journal.

Browser test: install Python Playwright and Chromium, then run `python3 test_browser.py`. For a custom browser binary, set `CHROMIUM_PATH`. The test uses fictional inputs, verifies actual output, and asserts no external requests.
