import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import { local } from 'laravel-vite-plugin/fonts';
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
            // Kept in resources/fonts as WOFF2 only (every browser the site's CSS runs in reads it), so each
            // font is downloaded once: fetched from Bunny, each weight came as WOFF2 and again as WOFF.
            fonts: [
                local('Plus Jakarta Sans', {
                    variants: [400, 500, 600, 700, 800].map((weight) => ({ src: `resources/fonts/plus-jakarta-sans-${weight}.woff2`, weight })),
                }),
                local('Instrument Serif', {
                    variants: [{ src: 'resources/fonts/instrument-serif-400-italic.woff2', weight: 400, style: 'italic' }],
                }),
            ],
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
