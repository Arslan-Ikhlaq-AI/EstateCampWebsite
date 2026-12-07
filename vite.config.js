import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import { bunny } from 'laravel-vite-plugin/fonts';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'node:path';

export default defineConfig({
    plugins: [
        laravel({
            input: 'resources/js/app.jsx',
            ssr: 'resources/js/ssr.jsx',
            refresh: true,
            // The same type as the app: Plus Jakarta Sans throughout, Instrument Serif italic for accents.
            fonts: [bunny('Plus Jakarta Sans', { weights: [400, 500, 600, 700, 800] }), bunny('Instrument Serif', { weights: [400], styles: ['italic'] })],
        }),
        react(),
        tailwindcss(),
    ],
    resolve: {
        alias: {
            'ziggy-js': resolve('vendor/tightenco/ziggy'),
        },
    },
    ssr: {
        // Bundle React, Inertia and the rest into bootstrap/ssr, so the SSR server runs without node_modules (as in the Docker image).
        noExternal: true,
    },
    server: {
        // The app's own Vite server takes 5173 when both run side by side.
        port: 5174,
        watch: {
            ignored: ['**/storage/framework/views/**'],
        },
    },
});
