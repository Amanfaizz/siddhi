import type { ReactNode } from 'react';
import { NavBar } from './components/NavBar';
import { Footer } from './components/Footer';

export function LandingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="landing-site">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <NavBar />
      <main id="main-content">{children}</main>
      <Footer />
    </div>
  );
}
