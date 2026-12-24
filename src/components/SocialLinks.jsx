import { site } from '../config/site';
import './SocialLinks.css';

const networks = {
  facebook: { label: 'Facebook', path: 'M14 21v-8h2.7l.4-3.1H14V7.9c0-.9.3-1.5 1.6-1.5h1.6V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.3H8V13h2.8v8z' },
  instagram: {
    label: 'Instagram',
    path: 'M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3Zm0 1.6a2.9 2.9 0 0 0-2.9 2.9v9a2.9 2.9 0 0 0 2.9 2.9h9a2.9 2.9 0 0 0 2.9-2.9v-9a2.9 2.9 0 0 0-2.9-2.9ZM12 7.4a4.6 4.6 0 1 1 0 9.2 4.6 4.6 0 0 1 0-9.2ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm4.8-2.9a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z',
  },
  linkedin: {
    label: 'LinkedIn',
    path: 'M4 9h3.4v11H4zM5.7 3.7a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM9.6 9h3.3v1.5c.5-.9 1.6-1.8 3.3-1.8 3.5 0 4.1 2.3 4.1 5.3v6h-3.4v-5.3c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V20H9.6z',
  },
};

export default function SocialLinks() {
  return (
    <ul className="social-links">
      {Object.entries(site.social).map(([key, url]) => (
        <li key={key}>
          <a className="social-links__link" href={url} target="_blank" rel="noreferrer" aria-label={networks[key].label}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" fillRule="evenodd" aria-hidden="true">
              <path d={networks[key].path} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
