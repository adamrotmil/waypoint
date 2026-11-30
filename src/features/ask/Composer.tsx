import { useState, type FormEvent, type KeyboardEvent } from "react";
import { ArrowUp } from "lucide-react";
import { Button } from "../../components";
import styles from "./Composer.module.css";

export interface ComposerProps {
  onSend: (question: string) => void;
}

export function Composer({ onSend }: ComposerProps) {
  const [value, setValue] = useState("");

  function submit() {
    const question = value.trim();
    if (!question) return;
    onSend(question);
    setValue("");
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    submit();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      submit();
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label htmlFor="question" className={styles.label}>
        Your question
      </label>
      <textarea
        id="question"
        className={styles.input}
        rows={2}
        placeholder="Ask about procedures, flight tests or the autonomy stack"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={handleKeyDown}
      />
      <Button
        type="submit"
        variant="primary"
        icon={<ArrowUp size={16} />}
        className={styles.send}
      >
        Send
      </Button>
    </form>
  );
}
