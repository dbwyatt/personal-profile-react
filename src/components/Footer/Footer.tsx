import { ArrowUpRight } from 'lucide-react';
import config from '../../config';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <p>&copy; {new Date().getFullYear()} Daniel Wyatt</p>
        <nav aria-label="Social">
          <a href={config.linkedin}>LinkedIn <ArrowUpRight aria-hidden="true" size={14} /></a>
          <a href={config.github}>GitHub <ArrowUpRight aria-hidden="true" size={14} /></a>
          <a href={config.x}>X <ArrowUpRight aria-hidden="true" size={14} /></a>
        </nav>
      </div>
    </footer>
  );
}
