import React from 'react';
import './App.css';

// Componente de Navegação
const Navbar = () => (
  <nav className="navbar">  
  </nav>
);

// Componente Hero (Destaque)
const Hero = () => {
  const handleClick = () => {
    window.location.href = "https://pt-br.react.dev/";
  };

  return (
    <header className="hero">
      <h1>Bem-vindo ao Futuro</h1>
      <p>Construindo interfaces incríveis com React.</p>
      <button onClick={handleClick}>Saiba Mais</button>
    </header>
  );
};

// Componente de Card
const Card = ({ title, text }) => (
  <div className="card">
    <h3>{title}</h3>
    <p>{text}</p>
  </div>
);

// Componente Principal
function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <section className="features">
        <Card title="Rápido" text="Performance otimizada com Virtual DOM." />
        <Card title="Modular" text="Componentes reutilizáveis e fáceis de manter." />
        <Card title="Moderno" text="As melhores práticas do mercado atual."/>
      </section>
      <footer className="footer">
        <p>&copy; 2026 - Criado com React</p>
      </footer>
    </div>
  );
}

export default App;