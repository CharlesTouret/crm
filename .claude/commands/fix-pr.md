# Fix PR Comments

Review and fix comments from a GitHub Pull Request.

## Usage

```
/fix-pr [PR_NUMBER]
```

If no PR number is provided, uses the current branch's PR.

## Instructions

You are tasked with fixing review comments on a GitHub Pull Request. Follow these steps:

### Step 1: Get PR Information

First, determine the PR number:

- If `$ARGUMENTS` is provided and is a number, use it as the PR number
- Otherwise, get the current branch's PR using: `gh pr view --json number -q .number`

### Step 2: Fetch Review Comments

Fetch all review comments using the GitHub CLI:

```bash
gh pr view <PR_NUMBER> --json reviews,comments --jq '.reviews[].body, .comments[].body'
```

Also fetch inline code review comments:

```bash
gh api repos/{owner}/{repo}/pulls/<PR_NUMBER>/comments --jq '.[] | "File: \(.path):\(.line // .original_line)\nComment: \(.body)\n---"'
```

### Step 3: Analyze and Display Comments

List all comments found, categorizing them:

- **Code changes requested**: Comments asking to modify code
- **Questions**: Comments asking for clarification (may not need code changes)
- **Approvals/Praise**: Positive feedback (no action needed)

Present the list to the user and ask which ones to fix if there are multiple.

### Step 4: Fix Each Comment

For each comment that requires a code change:

1. Read the relevant file
2. Understand what change is requested
3. Apply the fix using the Edit tool
4. Mark the comment as addressed

### Step 5: Commit and Push

After all fixes are applied:

1. Run lint to ensure no errors: `npm run lint`
2. Stage the changed files: `git add <files>`
3. Commit with a descriptive message:

   ```
   fix: address PR review comments

   - <summary of fix 1>
   - <summary of fix 2>
   ...

   Co-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>
   ```

4. Push to the same branch: `git push`

### Step 6: Report

Provide a summary of:

- How many comments were addressed
- What changes were made
- Link to the updated PR

## Notes

- Always preserve the existing code style
- If a comment is unclear, ask the user for clarification before making changes
- Run lint after each fix to catch issues early
- Never force push unless explicitly asked
