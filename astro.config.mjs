import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://masanobukojo.github.io',
  base: '/volunteer-site',
  vite: {
    plugins: [tailwindcss()],
  },
});