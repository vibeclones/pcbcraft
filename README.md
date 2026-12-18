# pcbcraft (Vibeclones mirror)

Hosted browser (WebAssembly) builds of [pcbcraft](https://github.com/tangency-labs/pcbcraft), an open-source electronics (PCB) design editor, by [Tangency Labs](https://github.com/tangency-labs). The code is theirs; this repo only builds and hosts it.

- Latest: `/pcbcraft/latest/`
- A specific version: `/pcbcraft/v<version>/`
- Version list: `/pcbcraft/versions.json`

Upstream's releases so far (0.2.0 and 0.3.0) are desktop downloads with no browser build (`skipped.json` says so), so each snapshot is named after the date and short hash of the upstream `main` commit it was built from, for example `/pcbcraft/v2026.10.12-ab12cd3/`. These are not official releases. A scheduled workflow builds new ones.

Upstream is licensed MIT OR Apache-2.0; it was GPL-3.0 when the first snapshot was built. Every version folder includes the license files it was built under and a `SOURCE.txt` naming the exact upstream commit it was built from; the source is at https://github.com/tangency-labs/pcbcraft.
