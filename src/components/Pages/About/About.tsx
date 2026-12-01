import { ArrowRight, ArrowUpRight } from 'lucide-react';
import config, { sitePath } from '../../../config';

export default function About() {
  return (
    <section className="shell interior">
      <p className="eyebrow">Senior Software Engineer</p>
      <h1>About me<span>.</span></h1>
      <p className="page-lede">
        I'm Daniel Wyatt, a senior full-stack software engineer. I've been building for the web since 2013,
        from custom solutions at Qualtrics to risk intelligence software at Pinpoint Predictive.
        At Reactful Bytes, I'm building Scrimmage to help players organize pickup games and Bearing to help people manage their goals.
      </p>
      <dl className="career-list">
        <div>
          <dt className="eyebrow">Current</dt>
          <dd><a href={config.company.url}>{config.company.name} <ArrowUpRight aria-hidden="true" size={20} /></a><p>2022&ndash;present</p><p>Co-Founder and Owner. Full-stack web and mobile app development and AI consulting.</p></dd>
        </div>
        <div>
          <dt className="eyebrow">Previously</dt>
          <dd><a href="https://pinpoint.ai/">Pinpoint Predictive <ArrowUpRight aria-hidden="true" size={20} /></a><p>2023&ndash;2026</p><p>Full-stack development for a risk intelligence platform serving property and casualty insurers.</p></dd>
        </div>
        <div>
          <dt className="eyebrow">Previously</dt>
          <dd><a href="https://www.qualtrics.com/">Qualtrics <ArrowUpRight aria-hidden="true" size={20} /></a><p>2015&ndash;2023</p><p>Full-stack development and custom solutions.</p></dd>
        </div>
      </dl>
      <a className="text-action" href={sitePath('projects/')}>See my projects <ArrowRight aria-hidden="true" size={17} /></a>
    </section>
  );
}
