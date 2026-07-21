import { useState } from 'react';
import Navbar from './components/Navbar/index';
import Login from './components/Login/index';
import Home from './pages/Home/index';
import About from './pages/About/index';
import Pricing from './pages/Pricing/index';
import Contact from './pages/Contact/index';
import './App.scss';

function App() {
  const [loginOpen, setLoginOpen] = useState(false);

  return (
    <div className="app">
      <Navbar onLoginClick={() => setLoginOpen(true)} />
      <Login open={loginOpen} setLoginOpen={setLoginOpen} onClose={() => setLoginOpen(false)} />
      <main>
        <section id="home">
          <Home />
        </section>
        <section id="about">
          <About />
        </section>
        <section id="pricing">
          <Pricing />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </main>
    </div>
  );
}

export default App;
