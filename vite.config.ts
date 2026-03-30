import { readFileSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'

import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'
import DevtoolsJson from 'vite-plugin-devtools-json'
import { viteStaticCopy } from 'vite-plugin-static-copy'
import { run } from 'vite-plugin-run'

const packageJson = JSON.parse(
  readFileSync(new URL('./package.json', import.meta.url), 'utf-8'),
) as { name: string }

const cesiumSource = 'node_modules/cesium/Build/Cesium'
const cesiumDir = 'cesiumStatic'

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  const shouldRsync = process.argv.includes('--rsync');
  const env = loadEnv(mode, process.cwd(), '');
  const deployPrefix = env.DEPLOY_PREFIX ?? '/apps/'
  const base = command === 'serve' ? '/' : `${deployPrefix}${packageJson.name}/`

  if (env.DEPLOY_USER && env.DEPLOY_PATH && env.DEPLOY_HOST && shouldRsync) {
    console.log(`rsync deploy to:  ${env.DEPLOY_USER}@${env.DEPLOY_HOST}:${env.DEPLOY_PATH}`)
  }

  return {
    base,
    define: {
      CESIUM_BASE_URL: JSON.stringify(`${base}${cesiumDir}/`),
    },
    plugins: [
      vue(),
      tailwindcss(),
      vueJsx(),
      viteStaticCopy({
        targets: [
          { src: `${cesiumSource}/ThirdParty`, dest: cesiumDir },
          { src: `${cesiumSource}/Workers`, dest: cesiumDir },
          { src: `${cesiumSource}/Assets`, dest: cesiumDir },
          { src: `${cesiumSource}/Widgets`, dest: cesiumDir },
          { src: `${cesiumSource}/Cesium.js`, dest: cesiumDir },
        ],
      }),
      ...(mode === 'development' ? [DevtoolsJson(), vueDevTools()] : []),
      ...(env.DEPLOY_USER && env.DEPLOY_PATH && env.DEPLOY_HOST && shouldRsync ? [
        run([{
          name: 'Deploy via Rsync',
          run: ['rsync', '-avz', '--delete', './dist/',
            `${env.DEPLOY_USER}@${env.DEPLOY_HOST}:${env.DEPLOY_PATH}`],
          build: true,
          condition: (file) => file.includes('dist')
        }])
      ] : []),
    ].filter(Boolean),
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  }
})
