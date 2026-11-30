import { ACTIONS, CANNED, FALLBACK_ANSWER, SOURCES } from "./mockData";
import type { AgentAction, Answer, Source, StreamEvent } from "./types";

/*
 * Mock API. Every call is async and has latency, like the real service will.
 * Any question that contains the word "timeout" fails, so you can build error states.
 */

const ANSWER_LATENCY_MS = 900;

export class ApiError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ApiError";
  }
}

function wait(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(signal.reason);
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        reject(signal.reason);
      },
      { once: true },
    );
  });
}

function pickAnswer(question: string): Answer {
  return CANNED.find((c) => c.match.test(question))?.answer ?? FALLBACK_ANSWER;
}

function failIfAsked(question: string) {
  if (/timeout/i.test(question))
    throw new ApiError("The model took too long to respond.");
}

/** Resolves with the whole answer at once. */
export async function ask(
  question: string,
  signal?: AbortSignal,
): Promise<Answer> {
  await wait(ANSWER_LATENCY_MS, signal);
  failIfAsked(question);
  return pickAnswer(question);
}

/**
 * Streams the answer as the model writes it. Yields text tokens, a citation event where the
 * answer has a marker like [1] (the marker itself is not sent as a token), then "done".
 * The backend shipped this first; the UI does not use it yet.
 */
export async function* streamAnswer(
  question: string,
  signal?: AbortSignal,
): AsyncGenerator<StreamEvent> {
  await wait(350, signal);
  failIfAsked(question);
  const { text, citations } = pickAnswer(question);
  const parts = text.split(/(\s+|\[\d+\])/).filter(Boolean);
  for (const part of parts) {
    const marker = /^\[(\d+)\]$/.exec(part);
    if (marker) {
      const citation = citations.find((c) => c.index === Number(marker[1]));
      if (citation) yield { type: "citation", citation };
      continue;
    }
    await wait(18 + Math.random() * 40, signal);
    yield { type: "token", text: part };
  }
  yield { type: "done" };
}

export function getSource(id: string): Source | undefined {
  return SOURCES[id];
}

let actions: AgentAction[] = structuredClone(ACTIONS);

export async function listActions(
  signal?: AbortSignal,
): Promise<AgentAction[]> {
  await wait(300, signal);
  return structuredClone(actions);
}

export async function decideAction(
  id: string,
  decision: "approved" | "rejected",
  note?: string,
): Promise<AgentAction> {
  await wait(300);
  const action = actions.find((a) => a.id === id);
  if (!action) throw new ApiError(`No action with id ${id}`);
  if (action.status !== "pending")
    throw new ApiError("This action was already decided.");
  const updated: AgentAction = {
    ...action,
    status: decision,
    decisionNote: note,
  };
  actions = actions.map((a) => (a.id === id ? updated : a));
  return structuredClone(updated);
}

/** Test helper: puts the in-memory actions back to their starting state. */
export function resetMockData() {
  actions = structuredClone(ACTIONS);
}
