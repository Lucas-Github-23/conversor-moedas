import React, { useState, useEffect } from 'react';
import { FaExchangeAlt } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { getCurrencies, getConversion } from '../../api/exchangeService';
import CurrencyInput from '../CurrencyInput/CurrencyInput';
import LoadingSpinner from '../LoadingSpinner/LoadingSpinner';
import styles from './ConverterBox.module.css';

const ConverterBox = () => {
  const [amount, setAmount] = useState(1);
  // EDITAR AQUI: Altere as moedas padrão conforme desejado
  const [fromCurrency, setFromCurrency] = useState('EUR'); // De: USD para EUR
  const [toCurrency, setToCurrency] = useState('JPY'); // Para: BRL para JPY
  // FIM DA EDIÇÃO
  const [currencyOptions, setCurrencyOptions] = useState([]);
  const [convertedAmount, setConvertedAmount] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCurrencies = async () => {
      try {
        const currencies = await getCurrencies();
        setCurrencyOptions(currencies);
      } catch (err) {
        setError('Erro ao carregar moedas.');
      }
    };
    fetchCurrencies();
  }, []);

  useEffect(() => {
    const convert = async () => {
      if (amount > 0 && fromCurrency && toCurrency) {
        setIsLoading(true);
        setError('');
        try {
          const result = await getConversion(amount, fromCurrency, toCurrency);
          setConvertedAmount(result);
        } catch (err) {
          setError(err.message);
          setConvertedAmount(null);
        } finally {
          setIsLoading(false);
        }
      } else {
        setConvertedAmount(null);
      }
    };

    const timeoutId = setTimeout(() => {
      convert();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [amount, fromCurrency, toCurrency]);

  const handleSwapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const formatCurrency = (value, currency) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 4,
    }).format(value);
  };

  return (
    <div className={styles.converterBox}>
      <div className={styles.inputsRow}>
        <CurrencyInput
          label="Valor"
          amount={amount}
          onAmountChange={(e) => setAmount(Number(e.target.value))}
          selectedCurrency={fromCurrency}
          onCurrencyChange={(e) => setFromCurrency(e.target.value)}
          currencyOptions={currencyOptions}
        />
        <motion.button
          className={styles.swapButton}
          onClick={handleSwapCurrencies}
          whileTap={{ scale: 0.95, rotate: 180 }}
          transition={{ type: 'spring', stiffness: 400, damping: 17 }}
          aria-label="Inverter moedas"
        >
          <FaExchangeAlt />
        </motion.button>
        <CurrencyInput
          label="Convertido para"
          amount={convertedAmount ? convertedAmount.toFixed(4) : ''}
          isInputDisabled={true}
          selectedCurrency={toCurrency}
          onCurrencyChange={(e) => setToCurrency(e.target.value)}
          currencyOptions={currencyOptions}
        />
      </div>

      <div className={styles.resultContainer}>
        {isLoading && <LoadingSpinner />}
        {error && <p className={styles.error}>{error}</p>}
        <AnimatePresence mode="wait">
          {!isLoading && !error && convertedAmount && (
            <motion.h2
              key={convertedAmount}
              className={styles.resultText}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              {formatCurrency(amount, fromCurrency)} = {formatCurrency(convertedAmount, toCurrency)}
            </motion.h2>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ConverterBox;
