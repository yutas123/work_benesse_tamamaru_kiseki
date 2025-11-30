import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import VueDevTools from 'vite-plugin-vue-devtools'


// https://vitejs.dev/config/
export default defineConfig((command)=>{
  const isDebug = process.argv.includes('--debug')
  const env = loadEnv(command.mode, process.cwd(), '')
  return{
    base: env.VITE_APP_BASE_URL,
    define: {
      'import.meta.env.APP_DEBUG': JSON.stringify(isDebug),
    },
    plugins: [
      vue(),
      vueJsx(),
      VueDevTools()
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('../src', import.meta.url))
      }
    },
    server: {
        port: 8080,
        headers: {
          'Cache-Control': 'no-store',
        }
    },
    build: {
        rollupOptions: {
            input: {
                "index": fileURLToPath(new URL('../index.html', import.meta.url)),
                "restore": fileURLToPath(new URL('../restore.html', import.meta.url)),
            }
        }
    }
  }
})
