# Faculty Notes Demo

A small classroom notebook for demonstrating GitChat on a complete Node.js project. It stores fictional notes in memory and listens only on the local computer. It deliberately includes a sample session secret for the security review exercise.

## Run locally

With Node 22 and npm installed, run `npm ci`, then `npm test`. Run `npm start` and open http://127.0.0.1:3100/notes. A fresh notebook returns an empty list.

## Three-minute GitChat walkthrough

1. Upload this folder's contents to a new GitHub repository. Keep package.json, package-lock.json, src, and test at the repository root. Exclude node_modules.
2. Index the repository in GitChat. Ask **How does a note travel from the HTTP request to storage, and which test checks that flow?** Follow the answer from src/server.js to src/app.js, src/notebook.js, and test/notes.test.js.
3. Open Vulnerabilities and run a scan. Expand the Express hardcoded session secret finding in src/app.js. Explain why a fixed example value should be replaced before deployment.
4. Preview the proposed edit. Look for SESSION_SECRET supplied by the environment and clear startup failure if it is missing. Discard any change that introduces another literal fallback.
5. Run tests and rescan. The HTTP test checks invalid input, successful creation, a session cookie, and retrieval. It supplies a fresh random test secret. Review both results before approving a draft PR.
6. Open Files changed on GitHub and compare it with GitChat's preview. A passing test covers the exercised behavior. Inspect missing-secret handling separately.

To repeat the demonstration, keep the original demo commit available. Generating a draft PR leaves the base branch available for another run until someone merges changes.
