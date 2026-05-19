/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Hero from "./components/Hero";
import PracticeAreas from "./components/PracticeAreas";
import Team from "./components/Team";
import Culture from "./components/Culture";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-surface">
      <Hero />
      <PracticeAreas />
      <Team />
      <Culture />
      <Footer />
    </div>
  );
}

