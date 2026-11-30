import React from 'react';
import Navigation from '../Navigation/Header';
import Footer from '../Footer/Footer';
import About from '../Pages/About/About';
import Contact from '../Pages/Contact/Contact';
import Home from '../Pages/Home/Home';
import Projects from '../Pages/Projects/Projects';

const pages = { home: Home, projects: Projects, about: About, contact: Contact };

export type Page = keyof typeof pages;

export default function App({ page }: { page?: string }) {
  const activePage = page && Object.prototype.hasOwnProperty.call(pages, page) ? page as Page : 'home';
  const Content = pages[activePage];
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navigation page={activePage} />
      <main id="main" tabIndex={-1}>
        <Content />
      </main>
      <Footer />
    </>
  );
}
