import type { Message } from "../../api/types";
import { Spinner } from "../../components";
import styles from "./MessageList.module.css";

export interface MessageListProps {
  messages: Message[];
  pending: boolean;
}

export function MessageList({ messages, pending }: MessageListProps) {
  return (
    <ol className={styles.list}>
      {messages.map((message) => (
        <li
          key={message.id}
          className={`${styles.message} ${styles[message.role]}`}
        >
          <span className={styles.author}>
            {message.role === "user" ? "You" : "Waypoint"}
          </span>
          <p className={styles.text}>{message.text}</p>
        </li>
      ))}
      {pending && (
        <li className={`${styles.message} ${styles.assistant}`}>
          <Spinner label="Waypoint is answering" />
        </li>
      )}
    </ol>
  );
}
