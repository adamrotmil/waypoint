/** A document the assistant can cite. */
export interface Source {
  id: string;
  title: string;
  /** Where the document lives, for example "Field ops handbook". */
  collection: string;
  updatedAt: string;
  excerpt: string;
}

/** Links a numbered marker in an answer, like [1], to a passage in a source. */
export interface Citation {
  index: number;
  sourceId: string;
  quote: string;
}

export interface Answer {
  /** Plain text. Citation markers appear inline as [1], [2] and so on. */
  text: string;
  citations: Citation[];
}

export type StreamEvent =
  | { type: "token"; text: string }
  | { type: "citation"; citation: Citation }
  | { type: "done" };

export type Role = "user" | "assistant";

export interface Message {
  id: string;
  role: Role;
  text: string;
  citations?: Citation[];
  createdAt: string;
}

export type ActionKind =
  "file_ticket" | "update_doc" | "schedule_test" | "run_eval";
export type ActionStatus = "pending" | "approved" | "rejected";
export type Risk = "low" | "medium" | "high";

/** Something the agent wants to do that a person has to approve first. */
export interface AgentAction {
  id: string;
  kind: ActionKind;
  title: string;
  summary: string;
  requestedAt: string;
  risk: Risk;
  status: ActionStatus;
  /** Passages the agent used to justify the action. */
  evidence: Citation[];
  /** Why a reviewer approved or rejected it. */
  decisionNote?: string;
}
