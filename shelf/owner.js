// The public/owner switch. The owner view is this same site, served by gsix.online behind the staff sign-in
// (/admin/motion-vault), which sets window.LOK_OWNER and adds the private extras. Nothing private lives in this repo.
export const owner = window.LOK_OWNER || null;
const VAULT = 'https://gsix.online/admin/motion-vault';
let known = false;
try { if (new URLSearchParams(location.search).has('owner')) localStorage.setItem('lok-owner', '1'); known = localStorage.getItem('lok-owner') === '1'; } catch {}
const page = location.pathname.includes('finds') || owner?.page === 'finds' ? 'finds' : 'shelf';
if (owner) {
  // In the owner view the tabs stay on gsix.online.
  for (const a of document.querySelectorAll('.tabs a')) {
    const to = a.getAttribute('href').replace('.html', '');
    a.href = to === 'shelf' ? VAULT : to === 'finds' ? `${VAULT}?page=finds` : `https://motion.gsix.online/${to}?owner=1`;
  }
}
if (owner || known) {
  const bar = document.createElement('div'); bar.className = 'switch';
  const link = (text, href, on) => Object.assign(document.createElement('a'), { textContent: text, href, ariaCurrent: on ? 'true' : null });
  bar.append(link('Public', `https://motion.gsix.online/${page}?owner=1`, !owner), link('Owner', `${VAULT}${page === 'finds' ? '?page=finds' : ''}`, !!owner));
  document.querySelector('header').prepend(bar);
}
