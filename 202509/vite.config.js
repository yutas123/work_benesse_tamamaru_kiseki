import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'
import fs from 'node:fs'
import fsExtra from 'fs-extra'
import path from 'node:path'
import { gray, green, red, yellow } from 'kolorist'

const outDir = 'dist'

// https://vite.dev/config/
export default defineConfig((command)=>{
  const isDebug = process.argv.includes('--debug')
  const env = loadEnv(command.mode, process.cwd(), '')
  console.log(`\n${gray(`[debug mode]`)} ${isDebug ? green('enabled') : red('disabled')}`)
  // const base = command.mode === "staging" && isDebug ? env.VITE_APP_BASE_URL.slice(0, -1)+"_debug" : env.VITE_APP_BASE_URL
  const remoteDirectoryExName = process.argv.includes('--rdexname') ? "_" + process.argv[process.argv.indexOf('--rdexname') + 1] : ''
  const base = remoteDirectoryExName ? env.VITE_APP_BASE_URL + remoteDirectoryExName + '_' : env.VITE_APP_BASE_URL
  return {
    base: base,
    define: {
      'import.meta.env.APP_BASE_URL': JSON.stringify(base),
      'import.meta.env.APP_DEBUG': JSON.stringify(isDebug),
      'import.meta.env.APP_BUILD_TIME': JSON.stringify(new Date().toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' })),
    },
    outDir: outDir,
    plugins: [
      vue(),
      ViteImageOptimizer()
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    },
    css: {
      preprocessorOptions: {
        scss: {
          api: 'modern-compiler'
        }
      }
    },
    server: {
      port: 8081,
      headers: {
        'Cache-Control': 'no-store',
      }
    },
    // logLevel: 'warning',
    build: {
      target: 'es2015',
      rollupOptions: {
        // external: ['phaser'],
        output: {
          entryFileNames: `assets/js/[name].js`,
          chunkFileNames: `assets/js/[name].js`,
          assetFileNames(assetInfo) {
            if (assetInfo.name.endsWith('.css')) {
              return `assets/css/[name].css`
            }
            const fontExts = ['.woff', '.woff2', '.ttf', '.eot']
            if (fontExts.some((ext) => assetInfo.name.endsWith(ext))) {
              return `assets/fonts/[name][extname]`
            }
            const imgExts = ['.png', '.jpg', '.jpeg', '.svg', '.gif', '.webp', '.avif']
            if (imgExts.some((ext) => assetInfo.name.endsWith(ext))) {
              return `assets/images/[name][extname]`
            }
            const soundExts = ['.mp3', '.ogg', '.wav', '.m4a']
            if (soundExts.some((ext) => assetInfo.name.endsWith(ext))) {
              return `assets/sounds/[name][extname]`
            }
            const videoExts = ['.mp4', '.webm']
            if (videoExts.some((ext) => assetInfo.name.endsWith(ext))) {
              return `assets/videos/[name][extname]`
            }
            return `assets/[name][extname]`
          }
        },
      },
      assetsInlineLimit: 0,
      assetsInclude: ['.png', '.jpg', '.jpeg', '.svg', '.gif', '.webp', '.avif'],
      minify: 'terser',
      terserOptions: {
        compress: {
          passes: 2
        },
        mangle: true,
        format: {
          comments: false
        }
      }
    },
    // esbuild: {
    //   drop: ['console', 'debugger']
    // },
    // ssr: {
    //     external: ['phaser']
    // },
    ssgOptions: {
      script: 'sync',
      formatting: 'prettify',
      onFinished() {
        console.log(`\n${gray(`[${command.mode}]`)} ${green('Build finished.')}`);
    
        const pluginName = 'vite-phaser';
        const buildDir = path.resolve(__dirname, './' + outDir);
        const cdnDir = path.resolve(__dirname, './' + outDir + '-cdn');
    
        if (!fs.existsSync(cdnDir)) {
          fs.mkdirSync(cdnDir, { recursive: true });
        }
    
        fs.readdirSync(buildDir).forEach((file) => {
          const filePath = path.join(buildDir, file);
          const cdnFilePath = path.join(cdnDir, file);
    
          if (file !== 'index.html') {
            fsExtra.moveSync(filePath, cdnFilePath, { overwrite: true });
          }
        });
    
        console.log(`${gray(`[${pluginName}]`)} ${green('Static assets moved to CDN directory.')}`);
    
        const viteDir = path.join(cdnDir, '.vite');
        if (fs.existsSync(viteDir)) {
          console.log(`\n${gray(`[${pluginName}]`)} ${yellow('Cleaning up .vite folder...')}`);
          fs.rm(viteDir, { recursive: true }, (err) => {
            if (err) console.error(`${gray(`[${pluginName}]`)} ${red(`Error: ${err}`)}`);
            console.log(`${gray(`[${pluginName}]`)} ${green('Cleaning up finished.')}\n`);
          });
        }
      }
    }
  }
})
