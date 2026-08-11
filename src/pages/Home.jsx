import { Hero } from '../sections/Hero';
import { SelectedWork } from '../sections/SelectedWork';
import { Services } from '../sections/Services';
import { About } from '../sections/About';
import { Process } from '../sections/Process';
import { Contact } from '../sections/Contact';

export function Home() {
  return (
    <main>
      <Hero />
      <SelectedWork />
      <Services />
      <About />
      <Process />
      <Contact />
    </main>
  );
}
