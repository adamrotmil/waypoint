import { useEffect, useState } from "react";
import { decideAction, listActions } from "../../api/client";
import type { AgentAction } from "../../api/types";
import { Spinner } from "../../components";
import { ActionCard } from "./ActionCard";
import styles from "./ReviewPage.module.css";

export function ReviewPage() {
  const [actions, setActions] = useState<AgentAction[] | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    listActions(controller.signal)
      .then(setActions)
      .catch(() => {
        /* aborted on unmount */
      });
    return () => controller.abort();
  }, []);

  async function handleApprove(id: string) {
    const updated = await decideAction(id, "approved");
    setActions(
      (current) => current?.map((a) => (a.id === id ? updated : a)) ?? null,
    );
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Review queue</h1>
        <p className={styles.subtitle}>
          Actions the agent wants to take. Nothing happens until someone
          approves it.
        </p>
      </header>
      {actions === null ? (
        <Spinner label="Loading actions" />
      ) : (
        <ul className={styles.list}>
          {actions.map((action) => (
            <li key={action.id}>
              <ActionCard action={action} onApprove={handleApprove} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
