import Link from 'next/link';
import './styles.css';

export const metadata = {
  title: { default: 'Jayraj Dodiya | Software engineer', template: '%s | Jayraj Dodiya' },
  description: 'Enterprise software engineering experience and applied AI workflow demos by Jayraj Dodiya.',
};

export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="site-header wrap">
          <Link href="/" className="brand">Jayraj Dodiya</Link>
          <nav aria-label="Main navigation">
            <Link href="/#projects">Projects</Link>
            <Link href="/#experience">Experience</Link>
            <Link href="/#learning">Learning</Link>
          </nav>
        </header>
        <main id="main" className="wrap">{children}</main>
        <footer className="wrap site-footer">Jayraj Dodiya <span>Ahmedabad, India</span></footer>
      </body>
    </html>
  );
}
