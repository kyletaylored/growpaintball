export interface NavLink {
  label: string;
  path: string;
}

export const mainNav: NavLink[] = [
  { label: 'Home', path: '/' },
  { label: 'Play', path: '/play' },
  { label: 'Support', path: '/support' },
  { label: 'Donate', path: '/donate' },
  { label: 'Fields', path: '/fields' },
];

export const footerNav: NavLink[] = [
  { label: 'Contact', path: '/contact' },
  { label: 'Sponsors', path: '/sponsors' },
  { label: 'Privacy', path: '/privacy' },
  { label: 'Terms', path: '/terms' },
];
