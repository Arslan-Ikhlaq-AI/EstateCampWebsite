import { usePage } from '@inertiajs/react';

/**
 * The header's links and the footer's, in order: the home page's sections
 * by their id, and the pages of their own by their address.
 */
const links = [
    { label: 'Product', section: 'product' },
    { label: 'ECScout AI', section: 'scout' },
    { label: 'Features', section: 'features' },
    { label: 'Teams', section: 'teams' },
    { label: 'Pricing', page: '/pricing' },
    { label: 'FAQ', section: 'faq' },
];

/**
 * The way to a home page section: a jump on the home page itself, and back
 * to the home page from any other.
 */
export function useSectionHref() {
    const isHome = usePage().component === 'Home';

    return (section) => (isHome ? `#${section}` : `/#${section}`);
}

/**
 * The site's links with their addresses, as they work from the page in view.
 */
export function useNavigation() {
    const sectionHref = useSectionHref();

    return links.map(({ label, section, page }) => ({ label, section, href: page ?? sectionHref(section) }));
}
