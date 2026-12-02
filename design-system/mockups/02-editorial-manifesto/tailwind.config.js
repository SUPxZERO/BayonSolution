import path from 'node:path';
import { fileURLToPath } from 'node:url';
import preset from '../../tailwind-preset.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** @type {import('tailwindcss').Config} */
export default {
  presets: [preset],
  content: [
    path.join(__dirname, 'index.html'),
    path.join(__dirname, 'app.js'),
  ],
};
