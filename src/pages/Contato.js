import { useState } from "react";

function Contato() {
  const [email, setEmail] = useState("");
  const [assunto, setAssunto] = useState("");
  const [mensagem, setMensagem] = useState("");

  const enviarFormulario = (evento) => {
    evento.preventDefault();
    alert(`Mensagem enviada com Sucesso!`);
    setEmail("");
    setAssunto("");
    setMensagem("");
  };

  return (
    <section className="secao">
      <h1 className="titulo">Fale Conosco</h1>
      <p className="paragrafo">Entre em contato com a nossa equipe.</p>

      <form onSubmit={enviarFormulario} className="formulario">
        <label className="label">Email:</label>
        <input
          className="input"
          type="email"
          value={email}
          onChange={(evento) => setEmail(evento.target.value)}
          required
        />

        <label className="label">Assunto:</label>
        <input
          className="input"
          type="text"
          value={assunto}
          onChange={(evento) => setAssunto(evento.target.value)}
          required
        />

        <label className="label">Mensagem:</label>
        <textarea
          className="input"
          value={mensagem}
          onChange={(evento) => setMensagem(evento.target.value)}
          required
        ></textarea>

        <button className="botao" type="submit">Enviar</button>
      </form>
    </section>
  );
}

export default Contato;


const estilo = document.createElement("style");
estilo.innerHTML = `
  .secao {
    background-color: #fff0f5;
    padding: 40px;
    border-radius: 16px;
    max-width: 600px;
    margin: 40px auto;
    box-shadow: 0 4px 10px rgba(255, 105, 180, 0.2);
    font-family: 'Segoe UI', sans-serif;
  }

  .titulo {
    color: #c71585;
    text-align: center;
    margin-bottom: 10px;
  }

  .paragrafo {
    color: #8b3a62;
    text-align: center;
    margin-bottom: 30px;
    font-size: 16px;
  }

  .formulario {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .label {
    font-weight: bold;
    color: #d1478c;
    font-size: 15px;
  }

  .input {
    padding: 10px;
    border: 2px solid #ffc0cb;
    border-radius: 8px;
    font-size: 14px;
    background-color: #fff;
    color: #333;
  }

  .input:focus {
    outline: none;
    border-color: #ff69b4;
    box-shadow: 0 0 5px rgba(255, 105, 180, 0.5);
  }

  textarea.input {
    min-height: 100px;
    resize: vertical;
  }

  .botao {
    background-color: #ff69b4;
    color: white;
    border: none;
    padding: 12px;
    border-radius: 10px;
    font-size: 16px;
    cursor: pointer;
    transition: background-color 0.3s ease;
  }

  .botao:hover {
    background-color: #d1478c;
  }
`;
document.head.appendChild(estilo);