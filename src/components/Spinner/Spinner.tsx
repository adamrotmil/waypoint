import styles from "./Spinner.module.css";

export interface SpinnerProps {
  /** Read by screen readers. */
  label?: string;
}

export function Spinner({ label = "Loading" }: SpinnerProps) {
  return <span className={styles.spinner} role="status" aria-label={label} />;
}
