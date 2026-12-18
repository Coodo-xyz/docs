# StrawPoll documentation

Source of https://docs.coodo.xyz, the user documentation of the StrawPoll Discord bot by Coodo.

Built with [Astro Starlight](https://starlight.astro.build): pages are `.mdx` files in `src/content/docs/`, the sidebar and site settings live in `astro.config.mjs`. Search is local (Pagefind), no third-party service.

## Write

```
npm ci
npm run dev
```

## Publish

```
sh deploy.sh
```

It pulls `main`, builds the static site and sends `dist/` to the strawpoll VM, where pm2 serves it (app `Docs`, `serve` on port 3006) behind the Cloudflare tunnel. No restart needed: `serve` reads the files on each request.

## Versions

Astro 5 and Pagefind 1.5.2 are pinned on purpose: the build machines have no AVX, and the native binaries of Astro 7 (compiler, lightningcss) and Pagefind 1.6 crash there with "Illegal instruction".
