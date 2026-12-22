---
name: ores-entity
description: Extract company metadata from HTML and JSON-LD. Use when this task is requested.
---

# Ores Tech · ores-entity

Pass html. Report missing fields and label identities unverified.

Use Node.js 24 from the repository root. Review the code and run npm ci and npm test before use. Adapt this ES module example to the requested input.

```js
import {entity} from './entity/index.mjs'
console.log(await entity({
  "html": "<meta property=\"og:site_name\" content=\"Clinic\">"
}))
```

Source: https://github.com/CNWAOHIRI/ores-entity
