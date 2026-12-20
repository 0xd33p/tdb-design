import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

export const sharedPlugins = () => [react(), tailwindcss()]
