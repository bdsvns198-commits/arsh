/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { WorkSection } from "./components/WorkSection";
import { AboutSection } from "./components/AboutSection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <main className="font-sans">
      <Navigation />
      <Hero />
      <WorkSection />
      <AboutSection />
      <Footer />
    </main>
  );
}
