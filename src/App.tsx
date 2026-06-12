import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { ProductDemo } from './components/ProductDemo';
import { TechStack } from './components/TechStack';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans selection:bg-medical-blue/20 selection:text-medical-dark overflow-x-hidden">
      <Header />
      
      <main className="flex-grow">
        <Hero />
        <ProductDemo />
        <Features />
        <TechStack />
      </main>

      <Footer />
    </div>
  );
}
