import type { AgentAction, Answer, Source } from "./types";

/*
 * Fixture data for the mock API. Willow is a fictional robotics company; the Wren is its
 * fictional survey drone. Nothing here describes a real product.
 */

export const SOURCES: Record<string, Source> = {
  "doc-preflight": {
    id: "doc-preflight",
    title: "Wren-4 preflight checklist, rev C",
    collection: "Field ops handbook",
    updatedAt: "2026-10-02",
    excerpt:
      "Before every flight, confirm both batteries read above 85%, the prop guards are seated, and the geofence matches the approved test card.",
  },
  "doc-battery": {
    id: "doc-battery",
    title: "Battery handling and storage policy",
    collection: "Safety",
    updatedAt: "2026-08-19",
    excerpt:
      "Store packs at 40 to 60% charge. Any pack that swells, or that drops more than 8% in a week of storage, goes to quarantine.",
  },
  "doc-ft212": {
    id: "doc-ft212",
    title: "Flight test report FT-212",
    collection: "Flight test",
    updatedAt: "2026-11-14",
    excerpt:
      "Two of six sorties aborted on low battery. Both used packs from lot B-17, which had sat at full charge for three weeks.",
  },
  "doc-retrain": {
    id: "doc-retrain",
    title: "Perception model retraining runbook",
    collection: "Autonomy",
    updatedAt: "2026-09-30",
    excerpt:
      "Retraining needs a labeled set of at least 2,000 frames per new obstacle class and a passing eval on the regression suite before release.",
  },
  "doc-release": {
    id: "doc-release",
    title: "Autonomy 3.8 release notes",
    collection: "Autonomy",
    updatedAt: "2026-11-03",
    excerpt:
      "3.8 adds wire detection below 15 m and tightens the return-home trigger from 20% to 25% battery.",
  },
};

interface CannedAnswer {
  match: RegExp;
  answer: Answer;
}

export const CANNED: CannedAnswer[] = [
  {
    match: /battery|batteries|pack|abort/i,
    answer: {
      text: "Both aborted sorties in FT-212 used packs from lot B-17, which had been stored at full charge for three weeks [1]. Policy is to store packs at 40 to 60% charge and to quarantine any pack that loses more than 8% in a week [2]. Pull lot B-17 and check it against that threshold before the next test.",
      citations: [
        {
          index: 1,
          sourceId: "doc-ft212",
          quote:
            "Both used packs from lot B-17, which had sat at full charge for three weeks.",
        },
        {
          index: 2,
          sourceId: "doc-battery",
          quote: "Store packs at 40 to 60% charge.",
        },
      ],
    },
  },
  {
    match: /preflight|checklist|before (a|the|every) flight/i,
    answer: {
      text: "Before every flight: both batteries above 85%, prop guards seated, and the geofence matching the approved test card [1]. Autonomy 3.8 also raised the return-home trigger to 25% battery, so plan sorties with that margin [2].",
      citations: [
        {
          index: 1,
          sourceId: "doc-preflight",
          quote:
            "Confirm both batteries read above 85%, the prop guards are seated, and the geofence matches the approved test card.",
        },
        {
          index: 2,
          sourceId: "doc-release",
          quote: "Tightens the return-home trigger from 20% to 25% battery.",
        },
      ],
    },
  },
  {
    match: /retrain|perception|obstacle|wire/i,
    answer: {
      text: "Adding an obstacle class needs at least 2,000 labeled frames and a passing regression eval before release [1]. Wire detection below 15 m shipped in Autonomy 3.8 [2], so start from that model.",
      citations: [
        {
          index: 1,
          sourceId: "doc-retrain",
          quote:
            "A labeled set of at least 2,000 frames per new obstacle class and a passing eval on the regression suite.",
        },
        {
          index: 2,
          sourceId: "doc-release",
          quote: "3.8 adds wire detection below 15 m.",
        },
      ],
    },
  },
];

export const FALLBACK_ANSWER: Answer = {
  text: "I couldn't find a document that answers that directly. The closest is the Wren-4 preflight checklist [1]. Try asking about batteries, preflight checks or retraining the perception model.",
  citations: [
    {
      index: 1,
      sourceId: "doc-preflight",
      quote: "Before every flight, confirm both batteries read above 85%.",
    },
  ],
};

export const SUGGESTED_QUESTIONS = [
  "Why did two sorties abort in FT-212?",
  "What's on the Wren-4 preflight checklist?",
  "What does it take to retrain perception for a new obstacle?",
];

export const ACTIONS: AgentAction[] = [
  {
    id: "act-101",
    kind: "update_doc",
    title: "Quarantine battery lot B-17",
    summary:
      "Mark lot B-17 as quarantined in the battery register and notify the test team.",
    requestedAt: "2026-11-30T14:05:00Z",
    risk: "medium",
    status: "pending",
    evidence: [
      {
        index: 1,
        sourceId: "doc-ft212",
        quote:
          "Both used packs from lot B-17, which had sat at full charge for three weeks.",
      },
      {
        index: 2,
        sourceId: "doc-battery",
        quote:
          "Any pack that swells, or that drops more than 8% in a week of storage, goes to quarantine.",
      },
    ],
  },
  {
    id: "act-102",
    kind: "file_ticket",
    title: "File a ticket: update the preflight checklist for 3.8",
    summary:
      "The checklist still assumes a 20% return-home trigger. Ask Field Ops to update it to 25%.",
    requestedAt: "2026-11-30T13:40:00Z",
    risk: "low",
    status: "pending",
    evidence: [
      {
        index: 1,
        sourceId: "doc-release",
        quote: "Tightens the return-home trigger from 20% to 25% battery.",
      },
      {
        index: 2,
        sourceId: "doc-preflight",
        quote: "The geofence matches the approved test card.",
      },
    ],
  },
  {
    id: "act-103",
    kind: "run_eval",
    title: "Run the regression eval on perception build 3.8.2",
    summary:
      "Build 3.8.2 changes the wire detector thresholds. Run the regression suite before it goes to the field.",
    requestedAt: "2026-11-30T12:15:00Z",
    risk: "low",
    status: "pending",
    evidence: [
      {
        index: 1,
        sourceId: "doc-retrain",
        quote: "A passing eval on the regression suite before release.",
      },
    ],
  },
  {
    id: "act-104",
    kind: "schedule_test",
    title: "Schedule a retest of the two aborted FT-212 sorties",
    summary:
      "Book Range 2 on Thursday morning and use packs from a lot that passed storage checks.",
    requestedAt: "2026-11-29T22:30:00Z",
    risk: "high",
    status: "pending",
    evidence: [
      {
        index: 1,
        sourceId: "doc-ft212",
        quote: "Two of six sorties aborted on low battery.",
      },
    ],
  },
  {
    id: "act-099",
    kind: "update_doc",
    title: "Link FT-212 from the battery policy",
    summary: "Add FT-212 as an example under the storage section.",
    requestedAt: "2026-11-28T16:00:00Z",
    risk: "low",
    status: "approved",
    evidence: [
      {
        index: 1,
        sourceId: "doc-battery",
        quote: "Store packs at 40 to 60% charge.",
      },
    ],
    decisionNote: "Good example. Approved.",
  },
];
