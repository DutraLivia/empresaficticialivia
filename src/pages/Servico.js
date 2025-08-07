const Servico = () => {
    return (
      <div className="servico">
        <h1 className="titulo-servico">Nossos Serviços</h1>
        <p className="texto-servico">Confira alguns dos nossos principais serviços:</p>
        <ul className="lista-servico">
          <li>Desenvolvimento de chatbots personalizados</li>
          <li>Análise e previsão de dados com IA</li>
          <li>Reconhecimento de padrões e imagens</li>
          <li>Automatização de processos inteligentes</li>
        </ul>
      </div>
    );
  };
  
  export default Servico;

  
  const estilo = document.createElement("style");
  estilo.innerHTML = `
    .servico {
      background-color: #fff0f5;
      padding: 50px 30px;
      border-radius: 16px;
      max-width: 700px;
      margin: 50px auto;
      font-family: 'Segoe UI', sans-serif;
      box-shadow: 0 4px 10px rgba(255, 105, 180, 0.2);
    }
  
    .titulo-servico {
      color: #c71585;
      text-align: center;
      font-size: 30px;
      margin-bottom: 15px;
    }
  
    .texto-servico {
      color: #8b3a62;
      text-align: center;
      font-size: 18px;
      margin-bottom: 20px;
    }
  
    .lista-servico {
      list-style-type: circle;
      color: #d1478c;
      font-size: 17px;
      padding-left: 30px;
      line-height: 1.8;
    }
  `;
  document.head.appendChild(estilo);
   