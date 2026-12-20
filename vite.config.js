import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react()],
    server: {
      proxy: {
        '/api/n8n-chat': {
          target: env.N8N_BASE_URL,
          changeOrigin: true,
          rewrite: (path) =>
            path.replace(/^\/api\/n8n-chat/, env.N8N_AGENT_PATH),
        },
      },
    },
  }
})