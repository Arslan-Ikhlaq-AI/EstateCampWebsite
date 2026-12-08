/**
 * Small helpers the admin panel's pages share.
 */

/** The first word of someone's name. */
export function firstName(name = '') {
    return name.trim().split(/\s+/)[0] ?? '';
}

/** Up to two initials for an avatar: "Omar Haddad" → "OH". */
export function initials(name = '') {
    const words = name.trim().split(/\s+/).filter(Boolean);

    return ((words[0]?.[0] ?? '') + (words.length > 1 ? words[words.length - 1][0] : '')).toUpperCase();
}

/** A count with its noun: 1 request, 3 requests. */
export function plural(count, singular, pluralForm = `${singular}s`) {
    return `${count.toLocaleString('en')} ${count === 1 ? singular : pluralForm}`;
}

/** The query string for a list's filters, leaving out the empty ones. */
export function cleanFilters(filters) {
    return Object.fromEntries(Object.entries(filters).filter(([, value]) => value !== '' && value !== null && value !== undefined && value !== 'all'));
}
