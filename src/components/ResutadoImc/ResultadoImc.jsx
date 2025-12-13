import styles from './ResultadoImc.module.css';

const ResultadoImc = ({ imc }) => {
    if (!imc) return null;

    const getResultado = (valor) => {
        // Corrige vírgula e garante número válido
        const imcNum = Number(String(valor).replace(',', '.'));

        if (isNaN(imcNum)) {
            return { classificacao: 'Valor inválido', cor: styles.erro };
        }

        if (imcNum < 18.5) {
            return { classificacao: 'Abaixo do peso', cor: styles.abaixo };
        }
        if (imcNum < 25) {
            return { classificacao: 'Peso normal', cor: styles.normal };
        }
        if (imcNum < 30) {
            return { classificacao: 'Sobrepeso', cor: styles.sobrepeso };
        }
        if (imcNum < 40) {
            return { classificacao: 'Obesidade', cor: styles.obesidade };
        }

        return { classificacao: 'Obesidade grave', cor: styles.obesidadeGrave };
    };

    const { classificacao, cor } = getResultado(imc);

    return (
        <div className={`${styles.resultadoContainer} ${cor}`}>
            <h3 className={styles.titulo}>Seu IMC:</h3>
            <p className={styles.imcValor}>{imc}</p>
            <p className={styles.classificacao}>Classificação: {classificacao}</p>
        </div>
    );
};

export default ResultadoImc;
