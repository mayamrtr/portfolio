// The site does not live at the root of the domain but in /portfolio.
// link('my-work/') turns into '/portfolio/my-work/'.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function link(path = '') {
	return `${base}/${path}`;
}
