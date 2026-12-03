import React from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Sobre from './components/Sobre.jsx';
import Servicos from './components/Servicos.jsx';
import Cases from './components/Cases.jsx';
import Indicadores from './components/Indicadores.jsx';
import Contato from './components/Contato.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Sobre />
        <Servicos />
        <Cases />
        <Indicadores />
        <Contato />
      </main>
      <Footer />
    </>
  );
}
