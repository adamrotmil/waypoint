# Contributing

Every change to Waypoint goes through a pull request. Nobody pushes to `main`, and GitHub enforces that.

## The team

- **Dana**, product. Writes the tickets in Linear and signs off on behavior.
- **Sam**, engineering lead. Reviews code.
- **Adam**, product designer who codes. Designs and ships UI.

Dana and Sam are played by Claude. Their reviews are posted from Adam's account and signed with their name.

## The loop

### 1. Pick up a ticket

In Linear, open the Waypoint project, assign yourself a ticket from **Todo** and move it to **In Progress**. Read the acceptance criteria first. If something is unclear, ask in the ticket's comments before you build.

### 2. Make a branch

Copy the branch name from the ticket (in Linear: `Cmd` + `Shift` + `.`). It looks like `adamrotmil/wil-12-stream-replies`. The ticket ID in the name is how Linear links your pull request to the ticket.

```sh
git switch main
git pull
git switch -c adamrotmil/wil-12-stream-replies
```

### 3. Build it

```sh
npm run dev
```

Commit in small steps. Write the message as what the commit does, in the present tense:

```sh
git add -A
git commit -m "Stream assistant replies word by word"
```

Before you push, run what CI runs:

```sh
npm run check
```

### 4. Open a pull request

```sh
git push -u origin HEAD
gh pr create --fill
```

Or push, then use the "Compare & pull request" button on GitHub. Start the title with the ticket ID, like `WIL-12 Stream assistant replies`, and fill in the template, with before and after screenshots for anything visual.

Opening the PR moves the ticket to **In Review**.

### 5. Checks and preview

Each PR runs five checks: `typecheck`, `lint`, `test`, `build` and `approval`. Vercel posts a preview link for the branch in the PR. Put that link in front of anyone who needs to see the change.

### 6. Review

Sam reviews the code; Dana reviews behavior when the ticket calls for it. Answer every comment: fix it with a new commit, or reply to say why not. Don't force-push once review has started, so reviewers can see what changed since they last looked.

When the PR is ready, Sam adds the `approved` label and the `approval` check turns green. **A new commit clears the label**, so any change after approval needs another look.

### 7. Land it

When all five checks are green, use **Squash and merge**. Keep the PR title as the commit title. GitHub deletes the branch, Linear moves the ticket to **Done**, and Vercel deploys `main` to production.

Then tidy up locally:

```sh
git switch main
git pull
git branch -d adamrotmil/wil-12-stream-replies
```

## If main moved while you worked

If GitHub says your branch is out of date or has conflicts, bring `main` into your branch:

```sh
git fetch origin
git rebase origin/main
# fix any conflicts, then for each file: git add <file>, and finally:
git rebase --continue
git push --force-with-lease
```

This is the one time you force-push during review. `--force-with-lease` refuses to overwrite commits you haven't seen.

## Code conventions

- **Tokens, not values.** Colors, spacing, type sizes, radii and shadows come from `src/styles/tokens.css`. Stylelint fails the build on a hex color anywhere else. Need a new token? Add it to `tokens.css` in the same PR and say why.
- **Components** live in `src/components/<Name>/` as `<Name>.tsx`, `<Name>.module.css`, `<Name>.test.tsx` and `index.ts`, and are exported from `src/components/index.ts`. Screens live in `src/features/<screen>/`.
- **Accessible by default.** Use real buttons and links, label every input, give icon-only buttons an `aria-label`, and make sure everything works from the keyboard.
- **Test behavior, not markup.** Find things the way a person would (`getByRole`, `getByLabelText`) and assert on what they'd see.
- **Keep PRs small.** Under about 300 changed lines reviews well. Split bigger work into a stack of PRs.
