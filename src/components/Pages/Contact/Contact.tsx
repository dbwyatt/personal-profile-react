import { ArrowUpRight, Mail } from 'lucide-react';
import config from '../../../config';

export default function Contact() {
  return (
    <section className="shell interior">
      <p className="eyebrow">Contact</p>
      <h1>Get in touch<span>.</span></h1>
      <div className="contact-links">
        <a className="action" href={`mailto:${config.email}`}><Mail aria-hidden="true" size={19} /> {config.email}</a>
        <a className="text-action" href={config.linkedin}>Find me on LinkedIn <ArrowUpRight aria-hidden="true" size={18} /></a>
      </div>
    </section>
  );
}
