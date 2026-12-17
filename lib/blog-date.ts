// Turkish long date, e.g. "17 Aralık 2026". Fixed time zone keeps server and
// client output identical.
export const formatBlogDate = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Istanbul' });
