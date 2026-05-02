import React from 'react';
import Navbar  from './components/Navbar/Navbar';
import Hero    from './components/Hero/Hero';
import About   from './components/About/About';
import Career  from './components/Career/Career';
import Gallery from './components/Gallery/Gallery';
import Titles  from './components/Titles/Titles';
import Social  from './components/Social/Social';
import Footer  from './components/Footer/Footer';

function App() {
  return (
    <div>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Career />
        <Gallery />
        <Titles />
        <Social />
      </main>
      <Footer />
    </div>
  );
}

export default App;
