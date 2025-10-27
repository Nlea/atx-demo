## Demo Flow
1. run `npm create mcp-lite@latest` (Cloudflare template)
2. open project in IDE
3. Explain template and components briefly (Hono, Zod, mcp-lite, Cloudflare Workers)
4. Move mcp server in its own file `mcp.ts`
5. Explain Cloudflare Binding docs
6. Uncomment KV from the wrangler.jsonc
7. Run `npm run cf-typgen` script from project to create worker-configuration.d.ts
8. Create one tool that uses a KV in the `mcp.ts`


```txt
npm install
npm run dev
```

```txt
npm run deploy
```

[For generating/synchronizing types based on your Worker configuration run](https://developers.cloudflare.com/workers/wrangler/commands/#types):

```txt
npm run cf-typegen
```

Pass the `CloudflareBindings` as generics when instantiation `Hono`:

```ts
// src/index.ts
const app = new Hono<{ Bindings: CloudflareBindings }>()
```
