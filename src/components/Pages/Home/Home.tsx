import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import config, { sitePath } from '../../../config';
import ProjectList from '../Projects/ProjectList';

export default function Home() {
  return (
    <>
      <section className="profile-band" aria-labelledby="profile-title">
        <div className="shell profile-layout">
          <div className="profile-copy">
            <p className="eyebrow"><span className="signal" /> Software engineer</p>
            <h1 id="profile-title">Daniel <span className="surname">Wyatt<span className="period">.</span></span></h1>
            <p className="profile-lede">
              AI goes brrr...and I still read the diff. <br />
              Currently building at{' '}
              <a href="https://reactfulbytes.com/">Reactful Bytes <ArrowUpRight aria-hidden="true" size={17} /></a>.
            </p>
            <div className="profile-actions">
              <a className="action" href="#selected-work">Explore my work <ArrowDown aria-hidden="true" size={17} /></a>
              <a className="text-action" href={sitePath('contact/')}>Get in touch <ArrowRight aria-hidden="true" size={17} /></a>
            </div>
          </div>
          <figure className="portrait">
            <img src={sitePath('img/daniel-headshot.webp')} width={768} height={768} alt="Daniel Wyatt" fetchPriority="high" />
            <figcaption className="eyebrow"><span>Daniel Wyatt</span><a href={config.linkedin}>LinkedIn <ArrowUpRight aria-hidden="true" size={14} /></a></figcaption>
          </figure>
        </div>
      </section>
      <section id="selected-work" className="work-band" aria-labelledby="work-title" tabIndex={-1}>
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Portfolio</p>
              <h2 id="work-title">Selected work</h2>
            </div>
            <a className="text-action" href={sitePath('projects/')}>All projects <ArrowRight aria-hidden="true" size={17} /></a>
          </div>
          <ProjectList limit={3} heading="h3" />
        </div>
      </section>
    </>
  );
}
