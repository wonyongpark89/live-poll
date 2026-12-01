# Live Poll

Audience: https://live.wonyongpark.com/

Presenter: https://live.wonyongpark.com/?present

Admin dashboard: https://live.wonyongpark.com/admin/

## Admin dashboard

Sign in with the same presenter Google account. The dashboard shows only your sessions. Search by name or room code, filter by answering status or archive state, and select **Review** to see question results. The selected session’s responses update live; use **Refresh** to reload totals in the session list.

- **New session** gives the poll a name and previews the questions before creating its room.
- **Open presenter** opens that room’s projector screen. **Edit questions** opens its question editor.
- **Duplicate session** copies the questions into a new room with empty results.
- **Archive session** closes answering and marks the room as ended. **Restore session** makes it available again with answering closed.
- **Rename**, **Copy join link**, and **Export CSV** are available in the selected session’s results area.

Sign in with the presenter Google account, enter questions and select **Create room**. The QR code sends students directly to that room. Students can also enter the four-digit code on the audience page.

## Writing questions

```text
? Which hazard worries you most for the UK?
- Flooding
- Heatwaves
- Storms
- Wildfire

? In one word, how do you feel about teaching this topic?
```

Start each question with `?`. A survey has 2–10 options, each beginning with `-`. A question without options accepts text. Each room supports up to 50 questions. Titles are limited to 300 characters, options to 120, and text answers to 200.

## Running a session

- Use **Next** and **Previous**, arrow keys or a presentation clicker. Changing questions opens answering.
- Use **Close answering** when finished; **Hide results** affects the projector only.
- Open-text results can be shown as a **Card wall** or **Word cloud**. Remove inappropriate answers with the card’s remove button.
- **Export CSV** downloads all room answers, replacing device IDs with R1, R2, etc.
- Start a new room for a new session. To preserve the meaning of existing results, question edits are blocked after a room has answers.

## Hosting and maintenance

`index.html` is the whole application. GitHub Pages serves the `main` branch of `wonyongpark89/live-poll`. The Cloudflare `live` CNAME points to `wonyongpark89.github.io` using DNS only. The existing main website has its own repository and DNS records.

Firebase project: `live-poll-25ad0`. Standard Firestore lives in `europe-west2` (London). The project uses Google sign-in for the presenter and anonymous authentication for audience devices. Public Firebase web config identifies the project; access is enforced by `firestore.rules`.

Only the verified presenter Google account in the rules can create or manage its own rooms or list results. Audience devices can read a room and their own known response documents. A survey vote overwrites that device’s previous vote; three deterministic text-response slots enforce the text limit in the database. A second browser or private window can obtain another identity, so this is for classroom polling, not secure ballots.

Moderation erases the answer text and retains an empty removed-slot marker. The marker keeps the answer limit consistent after a refresh and is omitted from results and CSV exports.

Deploy rules or authentication changes with the Firebase CLI:

```text
firebase deploy --only firestore:rules,auth --project live-poll-25ad0
```

Do not request names, student numbers or other personal information. Answers remain stored until removed. Deleting a parent room document alone does not remove its response subcollection: recursively delete the room when disposing of a session.

## Verification

Verified local app interactions with a stand-in backend, compiled and deployed Firestore rules, exercised live anonymous authentication and response validation through Firebase, and submitted actual survey/text answers through a browser. Google presenter sign-in requires a one-time account sign-in in the browser.

The admin update adds tested owner-scoped listing, search, counts, archive/restore, duplication, renaming and creation, plus desktop and phone layout checks. Synthetic data used for design QA is kept outside the deployed repository.
