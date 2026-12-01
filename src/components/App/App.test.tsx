import { render, screen, within } from '@testing-library/react';
import { expect, test } from 'vitest';
import App from './App';

test('marks the active page and links to the static projects page', () => {
  render(<App page="projects" />);

  expect(screen.getByRole('link', { name: 'Projects', current: 'page' })).toHaveAttribute('href', '/projects/');
  expect(screen.getByRole('heading', { name: /projects/i, level: 1 })).toBeInTheDocument();
  expect(screen.getAllByRole('heading', { level: 2 }).slice(0, 3).map((heading) => heading.textContent?.trim())).toEqual([
    'Scrimmage',
    'Bearing',
    'On-call Management',
  ]);
  for (const company of ['Reactful Bytes', 'Pinpoint Predictive', 'Qualtrics']) {
    expect(screen.queryByRole('heading', { name: company })).not.toBeInTheDocument();
  }
  expect(screen.getByRole('heading', { name: 'RAMP' })).toBeInTheDocument();
  expect(screen.queryByRole('link', { name: 'RAMP' })).not.toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'GS Trackme' })).toHaveAttribute('href', 'https://gstrackme.com/');
  expect(screen.getByRole('link', { name: 'Scrimmage' })).toHaveAttribute('href', 'https://scrimmage.app/');
  expect(screen.getByRole('heading', { name: 'Bearing' })).toBeInTheDocument();
  expect(screen.queryByRole('link', { name: 'Bearing' })).not.toBeInTheDocument();
});

test('features Daniel, his portrait and what he is currently building on the homepage', () => {
  render(<App page="home" />);

  expect(screen.getByRole('heading', { name: /Daniel\s*Wyatt/i, level: 1 })).toBeInTheDocument();
  expect(screen.getByRole('img', { name: 'Daniel Wyatt' })).toHaveAttribute('src', '/img/daniel-headshot.webp');
  const profile = screen.getByRole('region', { name: /Daniel\s*Wyatt/i });
  expect(profile).toHaveTextContent('Currently building at Reactful Bytes');
  expect(within(profile).getByRole('link', { name: 'Reactful Bytes' })).toHaveAttribute('href', 'https://reactfulbytes.com/');
  expect(screen.getByRole('link', { name: 'See career highlights' })).toHaveAttribute('href', '#career-highlights');
  const highlights = screen.getByRole('region', { name: 'Career Highlights' });
  expect(within(highlights).getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent?.trim())).toEqual([
    'Reactful Bytes',
    'Pinpoint Predictive',
    'Qualtrics',
  ]);
});

test('shows Reactful Bytes alongside current and past engineering work on the About page', () => {
  render(<App page="about" />);

  const career = screen.getByRole('main').querySelector('dl')!;
  expect(within(career).getAllByRole('link').map((link) => link.textContent?.trim())).toEqual([
    'Reactful Bytes',
    'Pinpoint Predictive',
    'Qualtrics',
  ]);
  expect(Array.from(career.children, (row) => row.textContent)).toEqual([
    expect.stringMatching(/^CurrentReactful Bytes\s+2022\u2013present/),
    expect.stringMatching(/^PreviouslyPinpoint Predictive\s+2023\u20132026/),
    expect.stringMatching(/^PreviouslyQualtrics\s+2015\u20132023/),
  ]);
  expect(within(career).getByRole('link', { name: 'Reactful Bytes' })).toHaveAttribute('href', 'https://reactfulbytes.com/');
  expect(within(career).getByText(/Co-Founder and Owner/)).toBeInTheDocument();
});

test('offers email and LinkedIn on the contact page', () => {
  render(<App page="contact" />);

  expect(screen.getByRole('link', { name: 'hello@danielwyatt.me' })).toHaveAttribute('href', 'mailto:hello@danielwyatt.me');
  expect(screen.getByRole('link', { name: 'Find me on LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/daniel-b-wyatt');
});

test('links only to LinkedIn and GitHub in the footer', () => {
  render(<App page="home" />);

  const social = screen.getByRole('navigation', { name: 'Social' });
  expect(within(social).getAllByRole('link').map((link) => link.getAttribute('href'))).toEqual([
    'https://www.linkedin.com/in/daniel-b-wyatt',
    'https://github.com/dbwyatt',
  ]);
});
