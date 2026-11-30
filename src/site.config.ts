// ─────────────────────────────────────────────────────────────
//  Your personal details. Edit this file to change what appears
//  in the header, home page and footer of every page.
// ─────────────────────────────────────────────────────────────
export const site = {
  name: 'Hercule Wu',
  // One line under your name on the home page.
  tagline: 'Astrophysicist · N-body simulations · Software',
  // Short intro paragraph on the home page (Markdown not supported here).
  intro:
    'Placeholder intro. I work on star clusters and their tidal tails using direct N-body simulations, and I build scientific software. This text lives in src/site.config.ts.',
  location: 'City, Country',
  affiliation: 'Institute / University',
  email: 'you@example.com',
  // Put an image in /public (e.g. public/avatar.jpg) and set its path here, or leave empty.
  avatar: '',
  // Path to a PDF of your CV in /public, or leave empty to hide the download button.
  cvPdf: '',
  links: [
    { label: 'GitHub', url: 'https://github.com/HerculeWu' },
    // { label: 'ORCID', url: 'https://orcid.org/0000-0000-0000-0000' },
    // { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=...' },
    // { label: 'LinkedIn', url: 'https://www.linkedin.com/in/...' },
  ],
  nav: [
    { label: 'Home', href: '/' },
    { label: 'CV', href: '/cv/' },
    { label: 'Projects', href: '/projects/' },
    { label: 'Life', href: '/life/' },
  ],
};
