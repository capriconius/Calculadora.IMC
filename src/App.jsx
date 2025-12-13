import { useState } from 'react';
import FormIMC from './components/Formulario/FormIMC'
import ResultadoImc from './components/ResutadoImc/ResultadoImc';


function App() {

  //estado para armazenar o valor do imc calculado
  const [imc, setImc] = useState(null);

  //funcao passada para o formulario calcular e setar o imc
  function calcularIMC(peso, altura) {

    if (peso > 0 && altura > 0) {
      const imcCalculado = peso / (altura * altura);
      setImc(imcCalculado.toFixed(2))
      console.log(imcCalculado)
    } else {
      setImc(null); //reseta se os valores forem invalidos
    }

  }

  return (
    <div className="container">
      <h1>Calculadora de IMC</h1>
      <FormIMC onCalcular={calcularIMC} />
      <ResultadoImc imc={imc} />

    </div>
  );
}

export default App