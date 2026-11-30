import { sitePath } from '../../config';
import type { Page } from '../App/App';

const links = [
  { page: 'home', title: 'Home', path: '' },
  { page: 'projects', title: 'Projects', path: 'projects/' },
  { page: 'about', title: 'About', path: 'about/' },
  { page: 'contact', title: 'Contact', path: 'contact/' },
] as const;

export default function Navigation({ page }: { page: Page }) {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a className="wordmark" href={sitePath()} aria-label="Daniel Wyatt home">DW<span>.</span></a>
        <nav aria-label="Main">
          {links.map((link) => (
            <a key={link.page} href={sitePath(link.path)} aria-current={page === link.page ? 'page' : undefined}>
              {link.title}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}