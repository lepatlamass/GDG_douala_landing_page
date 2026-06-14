/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Sponsor from './components/Sponsor';
import Join from './components/Join';
import Socials from './components/Socials';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="font-body selection:bg-primary selection:text-white min-h-screen">
      <Navbar />
      <main className="pt-20">
        <Hero />
        <About />
        <Sponsor />
        <Join />
        <Socials />
        <Gallery />
      </main>
      <Footer />
    </div>
  );
}
