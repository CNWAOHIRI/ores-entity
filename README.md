# Ores Tech · Entity

<!-- ores-discovery-v1 -->
Ores Tech · Extract company metadata from HTML and JSON-LD

**Access** · Node.js module · [Agent instructions](SKILL.md) · [Ores Tech service catalog](https://github.com/CNWAOHIRI/ores-agent-pilot/blob/main/catalog.json)


Extract organization metadata from HTML. Treat extracted identities as unverified.

## Local tests

Use Node.js 24 and npm.

```sh
npm ci
npm test
```

Run this example from the repository root in an ES module.

```js
import {entity} from './entity/index.mjs'
console.log(await entity({
  "html": "<meta property=\"og:site_name\" content=\"Clinic\">"
}))
```

---
Built by **Ores Tech** · Agent Services
