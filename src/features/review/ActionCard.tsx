import type {
  AgentAction,
  ActionKind,
  ActionStatus,
  Risk,
} from "../../api/types";
import { Badge, Button, type BadgeTone } from "../../components";
import styles from "./ActionCard.module.css";

const KIND_LABEL: Record<ActionKind, string> = {
  file_ticket: "Ticket",
  update_doc: "Doc change",
  schedule_test: "Test booking",
  run_eval: "Eval run",
};

const RISK_TONE: Record<Risk, BadgeTone> = {
  low: "neutral",
  medium: "warning",
  high: "danger",
};
const STATUS_TONE: Record<ActionStatus, BadgeTone> = {
  pending: "accent",
  approved: "success",
  rejected: "danger",
};

export interface ActionCardProps {
  action: AgentAction;
  onApprove: (id: string) => void;
}

export function ActionCard({ action, onApprove }: ActionCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.meta}>
        <span className={styles.kind}>{KIND_LABEL[action.kind]}</span>
        <Badge tone={RISK_TONE[action.risk]}>{action.risk} risk</Badge>
        <Badge tone={STATUS_TONE[action.status]}>{action.status}</Badge>
      </div>
      <h2 className={styles.title}>{action.title}</h2>
      <p className={styles.summary}>{action.summary}</p>
      {action.status === "pending" && (
        <div className={styles.actions}>
          <Button
            variant="primary"
            size="sm"
            onClick={() => onApprove(action.id)}
          >
            Approve
          </Button>
        </div>
      )}
    </article>
  );
}
