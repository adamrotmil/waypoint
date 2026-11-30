# Waypoint

Waypoint is the internal knowledge assistant at Willow, a robotics company. Engineers and field operators ask it questions and get answers grounded in Willow's own documents, with citations. An agent also proposes actions, like quarantining a battery lot or booking a retest, and a person approves or rejects each one in the review queue.

> **This is a practice codebase.** Willow, the Wren drone and every document in here are fictional. The team around this repo is played by Claude: tickets in Linear, code reviews, and some commits to `main`. Adam Rotmil uses it to practice shipping product design work in a production React and TypeScript codebase, end to end.

## Run it

You need Node 22 (see `.nvmrc`).

```sh
npm install
npm run dev
```

Then open http://localhost:5173.

## Scripts

| Command             | What it does                                                             |
| ------------------- | ------------------------------------------------------------------------ |
| `npm run dev`       | Starts the app with hot reload                                           |
| `npm run check`     | Runs everything CI runs except the build: types, lint, formatting, tests |
| `npm run typecheck` | TypeScript, strict mode                                                  |
| `npm run lint`      | ESLint for code, Stylelint for CSS (no hex colors outside the tokens)    |
| `npm run format`    | Formats every file with Prettier                                         |
| `npm test`          | Runs the tests once (`npm run test:watch` keeps them running)            |
| `npm run build`     | Production build into `dist/`                                            |

## Where things are

```
src/
  api/          Mock API and types. Swappable for the real service later.
  components/   Shared components: Button, Badge, Spinner. Each has its own CSS module and tests.
  features/     One folder per screen: ask/, review/
  layout/       The app shell and navigation
  styles/       tokens.css (the design tokens) and global.css
```

## The mock API

`src/api/client.ts` behaves like a slow network:

- `ask()` resolves with the whole answer after about a second.
- `streamAnswer()` streams the answer word by word, with a citation event wherever the text has a marker like `[1]`. The UI doesn't use it yet.
- Any question that contains the word "timeout" fails, so you can build error states.
- `listActions()` and `decideAction()` back the review queue.

## How we work

See [CONTRIBUTING.md](./CONTRIBUTING.md): how to pick up a ticket, branch, open a pull request, get it reviewed and land it.

