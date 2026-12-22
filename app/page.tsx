import A from '@/components/sections/A';
import Navigation from '@/components/sections/Navigation';
import Opening from '@/components/sections/Opening';
import Doors from '@/components/sections/Doors';
import Species from '@/components/sections/Species';
import Care from '@/components/sections/Care';
import Team from '@/components/sections/Team';
import Patients from '@/components/sections/Patients';
import Prices from '@/components/sections/Prices';
import Story from '@/components/sections/Story';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <A />
      <Navigation />
      <main id="main">
        <Opening />
        <Doors />
        <Species />
        <Care />
        <Team />
        <Patients />
        <Prices />
        <Story />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
