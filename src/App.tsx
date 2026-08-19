import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/sections/Hero';
import { Problem } from '@/components/sections/Problem';
import { Solution } from '@/components/sections/Solution';
import { Prototype } from '@/components/sections/Prototype';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { UseCases } from '@/components/sections/UseCases';
import { Features } from '@/components/sections/Features';
import { Market } from '@/components/sections/Market';
import { ExpertInsights } from '@/components/sections/ExpertInsights';
import { Roadmap } from '@/components/sections/Roadmap';
import { BusinessModel } from '@/components/sections/BusinessModel';
import { About } from '@/components/sections/About';
import { Impact } from '@/components/sections/Impact';
import { Contact } from '@/components/sections/Contact';

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Prototype />
        <HowItWorks />
        <UseCases />
        <Features />
        <Market />
        <ExpertInsights />
        <Roadmap />
        <BusinessModel />
        <About />
        <Impact />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
