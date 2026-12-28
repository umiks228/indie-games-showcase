import { Header } from './components/Header.jsx';
import { Hero } from './components/Hero.jsx';
import { Marquee } from './components/Marquee.jsx';
import { Catalog } from './components/Catalog.jsx';
import { Requirements } from './components/Requirements.jsx';
import { Reviews } from './components/Reviews.jsx';
import { Footer } from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:border-2 focus:border-ink focus:bg-acid focus:px-5 focus:py-3 focus:font-bold focus:text-ink"
      >
        Перейти к содержанию
      </a>

      <Header />

      <main id="main" tabIndex={-1}>
        <Hero />
        <Marquee />
        <Catalog />
        <Requirements />
        <Reviews />
      </main>

      <Footer />
    </>
  );
}
