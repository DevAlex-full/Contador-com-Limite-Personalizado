import { useState } from 'react';
import './App.css';

export default function ContadorComLimite() {
  const [valorInicial, setValorInicial] = useState(0);
  const [valorMaximo, setValorMaximo] = useState(10);
  const [contador, setContador] = useState(0);
  const [limiteAtingido, setLimiteAtingido] = useState(false);

  const handleIniciar = () => {
    setContador(valorInicial);
    setLimiteAtingido(false);
  };

  const aumentar = () => {
    if (contador < valorMaximo) {
      const novoValor = contador + 1;
      setContador(novoValor);
      if (novoValor === valorMaximo) {
        setLimiteAtingido(true);
      }
    }
  };

  const diminuir = () => {
    if (contador > 0) {
      setContador(contador - 1);
      setLimiteAtingido(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1 className="title">🎯 Contador com Limite</h1>

        <div className="input-group">
          <div className="input-field">
            <label>Valor Inicial</label>
            <input
              type="number"
              value={valorInicial}
              onChange={(e) => setValorInicial(Number(e.target.value))}
            />
          </div>

          <div className="input-field">
            <label>Valor Máximo</label>
            <input
              type="number"
              value={valorMaximo}
              onChange={(e) => setValorMaximo(Number(e.target.value))}
            />
          </div>

          <button onClick={handleIniciar} className="btn-definir">
            Definir Valores
          </button>
        </div>

        <div className="display-contador">
          <div className="contador-valor">{contador}</div>
          <div className="contador-limite">Limite: {valorMaximo}</div>
        </div>

        {limiteAtingido && (
          <div className="alerta">
            <p>⚠️ Valor máximo atingido!</p>
          </div>
        )}

        <div className="botoes">
          <button
            onClick={diminuir}
            disabled={contador === 0}
            className="btn-menos"
          >
            −
          </button>
          <button
            onClick={aumentar}
            disabled={contador === valorMaximo}
            className="btn-mais"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}