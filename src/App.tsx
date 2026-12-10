import { MotionConfig } from "framer-motion";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { Services } from "./components/sections/Services";
import { Differentials } from "./components/sections/Differentials";
import { About } from "./components/sections/About";
import { Process } from "./components/sections/Process";
import { Testimonials } from "./components/sections/Testimonials";
import { Faq } from "./components/sections/Faq";
import { CtaBand } from "./components/sections/CtaBand";
import { Contact } from "./components/sections/Contact";

function App() {
  return (
    // reducedMotion="user": com "reduzir movimento" ligado no sistema, tudo aparece parado
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-navy-950">
        <Header />
        <main>
          <Hero />
          <Services />
          <Differentials />
          <About />
          <Process />
          <Testimonials />
          <Faq />
          <CtaBand />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
