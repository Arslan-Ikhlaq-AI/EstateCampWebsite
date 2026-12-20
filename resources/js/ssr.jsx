import { createInertiaApp } from '@inertiajs/react';
import createServer from '@inertiajs/react/server';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import ReactDOMServer from 'react-dom/server';
import { route } from 'ziggy-js';

const appName = import.meta.env.VITE_APP_NAME || 'EstateCamp';

/**
 * Draws a page as full HTML, so search engines, AI assistants and link
 * previews read the real content, and browsers show it before any script runs.
 */
const renderPage = (page) =>
    createInertiaApp({
        page,
        render: ReactDOMServer.renderToString,
        title: (title) => (title ? `${title} · ${appName}` : appName),
        resolve: (name) => resolvePageComponent(`./Pages/${name}.jsx`, import.meta.glob('./Pages/**/*.jsx')),
        setup: ({ App, props }) => {
            // The browser gets route() from @routes; on the server it is built from the shared `ziggy` prop.
            global.route = (name, params, absolute) =>
                route(name, params, absolute, {
                    ...page.props.ziggy,
                    location: new URL(page.props.ziggy.location),
                });

            return <App {...props} />;
        },
    });

/**
 * Reads everything sent to this process.
 */
async function readInput() {
    let input = '';

    process.stdin.setEncoding('utf8');

    for await (const chunk of process.stdin) {
        input += chunk;
    }

    return input;
}

/*
 * Two ways to run, after `npm run build`:
 *
 * - `php artisan inertia:start-ssr` keeps this running as a server that draws
 *   each page it is sent (the Docker image does this).
 * - `node bootstrap/ssr/ssr.js --once` draws the one page given as JSON and
 *   stops, for hosting that cannot keep a server running. Laravel runs it
 *   and keeps the result (see App\Ssr\RenderOnceGateway).
 */
if (process.argv.includes('--once')) {
    const html = await renderPage(JSON.parse(await readInput()));

    process.stdout.write(JSON.stringify(html), () => process.exit(0));
} else {
    createServer(renderPage);
}
