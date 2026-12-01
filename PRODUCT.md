# Live Poll

An audience joins a four-digit room without an account and answers the presenter’s current survey or open-text question. The presenter signs in with Google, edits a question set, advances questions, opens or closes answering, hides results, moderates text, displays a card wall or word cloud, and exports CSV.

Hosting: a dedicated GitHub Pages repository at live.wonyongpark.com. Firebase Authentication and Firestore relay live answers; Firestore must be created in europe-west2 (London). Preserve the single-HTML application and the supplied guide’s light interface. No student names or personal details are requested.

The current implementation strengthens room creation, input validation, per-device response limits, and ownership rules. Device identities remain pseudonymous and are replaced with R1, R2, etc. in CSV exports. A second browser can obtain another device identity.

The admin dashboard uses a session agenda selected by the user: searchable session rows with the chosen room’s results below. The same presenter account can name, create, reopen, duplicate, archive and restore its sessions, review live question results, and export CSV. Archived rooms close answering and show an ended-session state to the audience. List response totals use server counts and a Refresh action; the selected room uses a live response listener.

The user supplied Mentimeter presentation references for the revised visual direction: a white canvas, geometric sans typography, large questions, pastel vertical survey columns, spacious response cards and a QR join rail with restrained presenter controls. Keep Live Poll's own branding and the session agenda. The references guide appearance; they do not request Mentimeter-specific features.

Multiple-choice presenter results offer vertical bars, horizontal bars and a pie chart through a Chart type selector. The chosen view is remembered in that browser and does not change answers. Dashboard session tools (edit, rename, duplicate, archive/restore and CSV export) live under Session settings, shown by a gear. Delete session asks for confirmation, closes answering, removes all response documents in bounded batches and then deletes the session. An interrupted deletion can be retried while the session remains closed.
