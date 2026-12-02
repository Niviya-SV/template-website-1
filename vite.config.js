import {defineConfig} from 'vite';import react from '@vitejs/plugin-react';
const REPO='bini-template-01-fashion'; // change to your GitHub repository name
export default defineConfig(({command})=>({plugins:[react()],base:command==='build'?`/${REPO}/`:'/'}));
