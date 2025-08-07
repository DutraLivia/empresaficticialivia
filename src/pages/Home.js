const Home = () => {
    return (
      <div className="home">
        <h1 className="titulo-home">Bem-vindo à PinkMind AI</h1>
        <p className="texto-home">PinkMind AI é uma empresa de inteligência artificial focada em desenvolver soluções inteligentes e inovadoras que facilitam o dia a dia das pessoas e empresas. Com tecnologia avançada e uma abordagem centrada no usuário, oferecemos ferramentas que conectam dados e insights para transformar desafios em oportunidades.</p>
      </div>
    );
  };
  
  export default Home;
  

  const estilo = document.createElement("style");
  estilo.innerHTML = `
    .home {
      background-color: #fff0f5;
      padding: 60px 30px;
      border-radius: 16px;
      max-width: 700px;
      margin: 50px auto;
      text-align: center;
      box-shadow: 0 4px 12px rgba(255, 105, 180, 0.2);
      font-family: 'Segoe UI', sans-serif;
    }
  
    .titulo-home {
      color: #c71585;
      font-size: 32px;
      margin-bottom: 15px;
    }
  
    .texto-home {
      color: #8b3a62;
      font-size: 18px;
    }
  `;
  document.head.appendChild(estilo);