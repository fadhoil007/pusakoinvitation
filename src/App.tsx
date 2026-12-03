import { useCallback, useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { MinangShowcase } from "./components/MinangShowcase";
import { OtherDesigns } from "./components/OtherDesigns";
import { Features } from "./components/Features";
import { Pricing } from "./components/Pricing";
import { FAQ } from "./components/FAQ";
import { Footer } from "./components/Footer";
import { DemoModal } from "./components/DemoModal";
import type { TemplateId } from "./types";

export default function App() {
  const [demo, setDemo] = useState<TemplateId | null>(null);
  const close = useCallback(() => setDemo(null), []);

  return (
    <div className="min-h-screen bg-gading text-lantak">
      <Navbar />
      <main>
        <Hero onOpen={setDemo} />
        <MinangShowcase onOpen={setDemo} />
        <OtherDesigns onOpen={setDemo} />
        <Features />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
      {demo && <DemoModal id={demo} onClose={close} onChange={setDemo} />}
    </div>
  );
}
