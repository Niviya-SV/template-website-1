import {defineConfig} from 'vite';import react from '@vitejs/plugin-react';
const REPO='template-website-1'; // change to your GitHub repository name
export default defineConfig(({command})=>({plugins:[react()],base:command==='build'?`/${REPO}/`:'/'}));
