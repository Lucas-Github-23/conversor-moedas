import React from 'react';
import styles from './CurrencyInput.module.css';

const CurrencyInput = ({
  amount,
  onAmountChange,
  selectedCurrency,
  onCurrencyChange,
  currencyOptions = [],
  label,
  isInputDisabled = false,
}) => {
  return (
    <div className={styles.group}>
      <label className={styles.label}>{label}</label>
      <div className={styles.inputContainer}>
        <input
          type="number"
          value={amount}
          onChange={onAmountChange}
          className={styles.input}
          min="0"
          disabled={isInputDisabled}
        />
        <select
          value={selectedCurrency}
          onChange={onCurrencyChange}
          className={styles.select}
        >
          {currencyOptions.map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default CurrencyInput;
