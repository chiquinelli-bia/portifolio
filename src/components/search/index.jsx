import { useId, useRef, useState } from "react";
import { SearchOrnament } from "./searchOrnament";
import styles from "./search.module.css";
import { VscSearchSparkle } from "react-icons/vsc";

export function Search({
  value = "",
  onChange,
  placeholder = "Explore meus projetos...",
  label = "Buscar projetos no portfólio",
  id,
}) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const inputRef = useRef(null);
  const [isKeyboardFocus, setIsKeyboardFocus] = useState(false);
  const pointerDownRef = useRef(false);

  const handleInputChange = (e) => {
    onChange?.(e.target.value);
  };

  const handleClear = () => {
    onChange?.("");
    inputRef.current?.focus();
  };

  return (
    <div
      role="search"
      className={`${styles.wrapper} ${isKeyboardFocus ? styles.keyboardFocus : ""}`}
      onPointerDown={() => {
        pointerDownRef.current = true;
        setIsKeyboardFocus(false);
      }}
      onFocus={() => {
        if (!pointerDownRef.current) {
          setIsKeyboardFocus(true);
        }
        pointerDownRef.current = false;
      }}
      onBlur={() => {
        setIsKeyboardFocus(false);
      }}
    >
      <label htmlFor={inputId} className="srOnly">
        {label}
      </label>

      <div className={styles.topSection}>
        <button
          type="button"
          onClick={() => inputRef.current?.focus()}
          className={styles.searchBadge}
        >
          <VscSearchSparkle aria-hidden="true" />
        </button>

        <SearchOrnament />
      </div>

      <div className={styles.inputContainer}>
        <input
          ref={inputRef}
          id={inputId}
          type="search"
          value={value}
          onChange={handleInputChange}
          placeholder={placeholder}
          className={styles.input}
          autoComplete="off"
        />

        {value.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            className={styles.clearButton}
            aria-label="Limpar busca"
          >
            <span aria-hidden="true">✕</span>
          </button>
        )}
      </div>

      <SearchOrnament inverted />
    </div>
  );
}
