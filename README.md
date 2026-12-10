# Live Poll

Audience: https://live.wonyongpark.com/

Presenter: https://live.wonyongpark.com/?present

Admin dashboard: https://live.wonyongpark.com/admin/

## Admin dashboard

Sign in with the same presenter Google account. The dashboard shows only your sessions. Search by name or room code, filter by answering status or archive state, and click a **session title** to see its details and question results. The selected session’s responses update live; use **Refresh** to reload totals in the session list.

- **New session** gives the poll a name and previews the questions before creating its room.
- **Open presenter** opens that room’s projector screen. The gear button opens **Session settings**, containing **Edit questions**, **Rename**, **Duplicate session**, **Archive session** / **Restore session**, and **Export CSV**.
- **Duplicate session** copies the questions into a new room with empty results.
- **Archive session** closes answering and marks the room as ended. **Restore session** makes it available again with answering closed.
- **Copy join link** remains beside the presenter button. **Delete session**, at the bottom of the gear menu, permanently removes the session and all its responses after confirmation. If deletion is interrupted, use **Delete session** again to finish; the session remains closed.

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

- The presenter uses a white presentation canvas with vertical survey columns or a spacious text-card wall. The right-hand QR panel shows the join address, room code and actual response total; phones use a compact joining strip.
- Use **Next** and **Previous**, arrow keys or a presentation clicker. Changing questions opens answering.
- Use **Close answering** when finished. **Hide results** hides the question's results in presenter and embedded displays; students can still answer while answering is open.
- For multiple-choice questions, choose **Vertical bars**, **Horizontal bars**, or **Pie chart** from **Chart type**. Percentages are prominent, with smaller vote counts. Wide pie charts connect slices to colour-matched markers beside option names; percentages and quieter vote counts share the row beneath. Narrow charts use a larger pie with a colour key beneath it, including zero-vote choices. Mobile controls follow the results so they stay readable. Display style and results visibility are saved per question and shared with embedded displays. Changing charts does not change votes.
- Open-text results can be shown as a **Card wall** or **Word cloud**. Remove inappropriate answers with the card’s remove button.
- Open-text cards use varied light pastel backgrounds without borders.
- To start a fresh round, select a question in the dashboard and choose **Clear responses**. Confirm the question and room before clearing. This permanently removes only that question’s responses, closes answering, and resets participants’ previous votes and text-answer limits. Open answering when ready. Other questions and display settings are kept. If interrupted, retry **Clear responses** for that question; the room stays closed until clearing finishes.
- The presenter’s top-left **Back to dashboard** arrow returns to the same session. Manage questions, export CSV and sign out from the dashboard. CSV downloads all room answers, replacing device IDs with R1, R2, etc.
- Start a new room for a new session. To preserve the meaning of existing results, question edits are blocked after a room has answers.

## Embedding in your HTML lecture decks

For decks hosted on **https://wonyongpark.com**:

1. In the dashboard, click a **session title**, then **Embed in slides**.
2. Keep **Whole session — all questions**, **Hosted HTML deck** and **https://wonyongpark.com**, then **Save and copy embed**.
3. Paste the copied block into a slide with a defined height. This one embed includes every question in the session. Include the copied `embed.js` helper once per deck; repeated copies are harmless.
4. Open the deck before the lecture and sign in inside the first embedded poll if prompted. Use **Open lecturer controls** in a separate window to manage answering, reveal results and change chart styles.

The whole-session embed follows the active question in lecturer controls. You can also use its **Previous**, **Next** or question picker. Changing questions inside the embed closes answering; open it from lecturer controls when ready. Each question keeps its saved chart style and results visibility. Merely showing or returning to the embed leaves the current question and answering state unchanged. Leaving a poll slide does not close answering automatically. Navigation keys pressed inside the poll are passed back to your deck; arrow keys within the question picker operate that picker.

For polls placed individually between lecture slides, choose **Selected question only** instead. Select the question in the dashboard before copying. This mode has a clean display with no question controls: its iframe stays pinned to that question and activates it when visible. You can choose its chart/text style and whether results start hidden when saving the snippet.

The saved website is an exact origin: `https://www.wonyongpark.com` or another subdomain needs its own setup. Embed displays require the session owner's sign-in, so sharing a deck does not give other people access to presenter results. Before a new cohort, duplicate the session and generate embeds for the new room.

**Download local example** provides a working custom HTML deck containing the session's questions and navigation. It also enables local-file embedding for that session. Choose **Local HTML file** when creating snippets specifically for downloaded decks.

If your deck uses custom navigation instead of a document key handler, handle the helper's event and prevent its fallback key event:

```js
window.addEventListener('livepoll:navigate', event => {
  event.preventDefault();
  if (event.detail.direction === 'next') nextSlide();
  else previousSlide();
});
```

Your host page's Content Security Policy, if present, must allow frames and scripts from `https://live.wonyongpark.com`.

## Sample answers for rehearsal

`admin/sample-answers.html?room=1234` fills a room with practice answers from simulated devices, so you can rehearse a session or show what results will look like. Sample sets live in `admin/samples/<room>.json` (one entry per question: vote counts for multiple choice, a list of answers for open text). Open the page and keep it open, then in lecturer controls go to each question with answering open: the page sends that question's answers once and logs what it did. Each simulated device is an anonymous sign-in, exactly like a phone. Before teaching, use **Clear responses** on each question to remove the samples.

## Hosting and maintenance

`index.html` contains the application; `embed.js` is the HTML-deck adapter. Keep `assets/fonts/` alongside them: the interface self-hosts DM Sans under its included open font license. GitHub Pages serves the `main` branch of `wonyongpark89/live-poll`. The Cloudflare `live` CNAME points to `wonyongpark89.github.io` using DNS only. The existing main website has its own repository and DNS records.

Firebase project: `live-poll-25ad0`. Standard Firestore lives in `europe-west2` (London). The project uses Google sign-in for the presenter and anonymous authentication for audience devices. Public Firebase web config identifies the project; access is enforced by `firestore.rules`.

Only the verified presenter Google account in the rules can create or manage its own rooms or list results. Audience devices can read a room and their own known response documents. A survey vote overwrites that device’s previous vote; three deterministic text-response slots enforce the text limit in the database. A second browser or private window can obtain another identity, so this is for classroom polling, not secure ballots.

Moderation erases the answer text and retains an empty removed-slot marker. The marker keeps the answer limit consistent after a refresh and is omitted from results and CSV exports.

Deploy rules or authentication changes with the Firebase CLI:

```text
firebase deploy --only firestore:rules,auth --project live-poll-25ad0
```

Do not request names, student numbers or other personal information. Answers remain stored until removed. Use **Delete session** in the dashboard to remove a session and its response subcollection together; deleting only a parent document in the Firebase console leaves its responses behind.

## Verification

Verified local app interactions with a stand-in backend, compiled and deployed Firestore rules, exercised live anonymous authentication and response validation through Firebase, and submitted actual survey/text answers through a browser. Google presenter sign-in requires a one-time account sign-in in the browser.

The admin update adds tested owner-scoped listing, search, counts, archive/restore, duplication, renaming and creation, plus desktop and phone layout checks. Synthetic data used for design QA is kept outside the deployed repository.

Responsive chart updates were checked in an isolated headless browser at 320, 390, 485, 768, 1187, 1440 and 1920px widths, including centred counters, aligned chart controls, desktop leader endpoints, long option labels, empty and unanimous pies, and resizing between layouts. This verifies emulated layouts; it does not replace a check on a physical phone.

Embedding was checked with an isolated custom HTML deck and stand-in backend: whole-session navigation, following lecturer controls, response isolation between questions, archive/origin protection, preserved view settings, fixed question activation, navigation keys, wrong-owner protection, generated snippets and local examples. Actual Google sign-in inside a hosted lecture iframe still needs your first pre-lecture check in the browser you will use.
