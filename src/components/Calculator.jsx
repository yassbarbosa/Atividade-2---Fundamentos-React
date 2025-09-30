import { useState } from "react";

const Calculator = () => {
  const [x, setX] = useState("");
  const [y, setY] = useState("");
  const [result, setResult] = useState(null);

  const somar = () => setResult(Number(x) + Number(y));
  const subtrair = () => setResult(Number(x) - Number(y));
  const multiplicar = () => setResult(Number(x) * Number(y));
  const dividir = () => setResult(Number(x) / Number(y));

  return (
    <div>
      <input type="number" value={x} onChange={(e) => setX(e.target.value)} />
      <input type="number" value={y} onChange={(e) => setY(e.target.value)} />

      <div>
        <button onClick={somar}>Somar</button>
        <button onClick={subtrair}>Subtrair</button>
        <button onClick={multiplicar}>Multiplicar</button>
        <button onClick={dividir}>Dividir</button>
      </div>

      {result !== null && (
        <p>Resultado: {result}</p>
      )}
    </div>
  );
};

export default Calculator;
