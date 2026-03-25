/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import Story from './components/Story';
import Quiz from './components/Quiz';
import Social from './components/Social';
import Locator from './components/Locator';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

export default function App() {
  return (
    <main className="min-h-screen bg-drp-cream font-sans text-drp-dark selection:bg-drp-cherry selection:text-white">
      <Navbar />
      <Hero />
      <Products />
      <Story />
      <Quiz />
      <Social />
      <Locator />
      <Newsletter />
      <Footer />
    </main>
  );
}
