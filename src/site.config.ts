// ─────────────────────────────────────────────────────────────
//  Your personal details. Edit this file to change what appears
//  in the header, home page and footer of every page.
// ─────────────────────────────────────────────────────────────
export const site = {
  name: 'Wenjie Wu',
  // One line under your name on the home page.
  tagline: 'Astrophysicist · N-body simulations · AI agents for research',
  // Short intro paragraph on the home page (Markdown not supported here).
  intro:
    'I am at the Argelander-Institut für Astronomie in Bonn, where I study star clusters and their tidal tails with direct N-body simulations. I also build AI agents and tools that help with research, and I enjoy taking them to hackathons with my team, Argelander.',
  location: 'Bonn, Germany',
  affiliation: 'Argelander-Institut für Astronomie, University of Bonn',
  // Shown as plain text with [at] instead of @, so scrapers can't harvest it.
  email: 'herculewu [at] icloud.com',
  // Put an image in /public (e.g. public/avatar.jpg) and set its path here, or leave empty.
  avatar: '/avatar.jpg',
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
