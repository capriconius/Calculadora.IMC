import { useState } from "react";
import styles from './FormIMC.module.css';

function FormIMC({ onCalcular }) {

    //estados para gerenciar o input dos usuarios
    const [peso, setPeso] = useState('');
    const [altura, setAltura] = useState('');
    const [erro, setErro] = useState('');

    //funçao executada ao submetero formulario
    const handleSubmit = (event) => {
        event.preventDefault();

        //converte os valores para numeros
        const pesoNum = parseFloat(peso);
        const alturaNum = parseFloat(altura);

        //validação básica
        if (!pesoNum || isNaN(pesoNum) || pesoNum <= 0 || !alturaNum || isNaN(alturaNum) || alturaNum <= 0) {
            setErro('Insira valores válidos e positivos');
            onCalcular(0, 0); //reseta o imc na tela
            return;//interrompe a função se houver erro
        }

        setErro(''); //limpar mensagem de erro

        //chamando a funcao passada pelo componente pai (app);
        onCalcular(pesoNum, alturaNum);

        // setPeso(''); //limpando o formulario
        // setAltura('');
    }

    //o componente deve sempre retornar o jsx(interface)
    return (
       <div>
            <form className={styles.formContainer} onSubmit={handleSubmit}>
                <div className={styles.inputGroup}>
                    <label className={styles.label} htmlFor="peso">Peso (kg):</label>
                    <input className={styles.input}
                        placeholder="Ex.: 60.9"
                        type="number"
                        id="peso"
                        required
                        value={peso}
                        onChange={(e) => setPeso(e.target.value)} />
                </div>
                <div className={styles.inputGroup} >
                    <label className={styles.label} htmlFor="altura">Altura (m):</label>
                    <input
                        className={styles.input}
                        placeholder="Ex.: 1.75"
                        type="number"
                        id="altura"
                        required
                        value={altura}
                        onChange={(e) => setAltura(e.target.value)} />
                </div>
                {erro && <p className={styles.erro}>{erro}</p>}

                <button className={styles.button} type="submit">Calcular</button>
            </form>
        </div>

    )
}



export default FormIMC;