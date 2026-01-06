import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Tambahkan baris di bawah ini (sesuaikan dengan nama repository GitHub kamu)
  base: '/desa-bersih-app/', 
  
  plugins: [react()],
  
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});