import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'], theme: { extend: { colors: { ink: '#080b16', panel: '#101629', violet: '#8b5cf6', cyan: '#5ee7f5' }, boxShadow: { glow: '0 0 50px rgba(139,92,246,.16)' } } }, plugins: [] };
export default config;
