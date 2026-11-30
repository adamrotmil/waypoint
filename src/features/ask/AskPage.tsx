import { useState } from "react";
import { ask } from "../../api/client";
import type { Message } from "../../api/types";
import { Composer } from "./Composer";
import { MessageList } from "./MessageList";
import styles from "./AskPage.module.css";

let nextId = 0;
const newId = () => `msg-${++nextId}`;

export function AskPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [pending, setPending] = useState(false);

  async function handleSend(question: string) {
    const userMessage: Message = {
      id: newId(),
      role: "user",
      text: question,
      createdAt: new Date().toISOString(),
    };
    setMessages((m) => [...m, userMessage]);
    setPending(true);
    try {
      const answer = await ask(question);
      setMessages((m) => [
        ...m,
        {
          id: newId(),
          role: "assistant",
          text: answer.text,
          citations: answer.citations,
          createdAt: new Date().toISOString(),
        },
      ]);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Ask Waypoint</h1>
        <p className={styles.subtitle}>
          Answers from Willow&apos;s procedures, test reports and release notes.
        </p>
      </header>
      <div className={styles.thread}>
        {messages.length === 0 ? (
          <p className={styles.empty}>Ask a question to get started.</p>
        ) : (
          <MessageList messages={messages} pending={pending} />
        )}
      </div>
      <div className={styles.composer}>
        <Composer onSend={handleSend} />
      </div>
    </div>
  );
}
