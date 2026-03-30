# vue-vite-cesium-tailwind-mah

A starter template for [CesiumJS](https://cesium.com/) with Vue 3, Vite, and Tailwind CSS 4.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar)

## Recommended Browser Setup

- Chromium (Chrome, Edge, Brave):
    - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
    - [Custom Object Formatters](http://bit.ly/object-formatters)
- Firefox:
    - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
    - [Custom Object Formatters](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Project Setup

```sh
bun install
```

This also creates a `public/cesiumStatic` symlink to the Cesium build assets (via `postinstall`), which the dev server needs to serve Cesium's static files.

### Development

```sh
bun run dev
```

### Type-Check, Build for Production

```sh
bun run build
```

### Lint

```sh
bun run lint
```

### Deploy

Configure deployment in `.env`:

```env
DEPLOY_PREFIX=/apps/
DEPLOY_HOST=example.com
DEPLOY_USER=joeblow
DEPLOY_PATH=/var/www/example/apps/myapp
```

Then:

```sh
bun run deploy
```

This builds for production and rsyncs `dist/` to the remote server. The production base path is derived from the package name (`/apps/vue-vite-cesium-tailwind-mah/`), so Cesium assets resolve correctly under that subpath.

## How Cesium Assets Work

- **Dev**: A symlink `public/cesiumStatic` points to `node_modules/cesium/Build/Cesium`, served by Vite's static file server.
- **Build**: `vite-plugin-static-copy` copies Cesium assets into `dist/cesiumStatic/`. The `CESIUM_BASE_URL` define tells Cesium where to find them at runtime.

## Type Support for `.vue` Imports

TypeScript cannot handle type information for `.vue` imports by default, so we use `vue-tsc` for type checking. In editors, [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) makes the TypeScript language service aware of `.vue` types.

## Customize Configuration

See [Vite Configuration Reference](https://vite.dev/config/).