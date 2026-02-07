import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { NewArrivals } from './components/NewArrivals';
import { ExclusiveSale } from './components/ExclusiveSale';
import { AboutUs } from './components/AboutUs';
import { ScentExplorer } from './components/ScentExplorer';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <NewArrivals />
        <ExclusiveSale />
        <AboutUs />
        <ScentExplorer />
      </main>
      <Footer />
    </div>
  );
}
