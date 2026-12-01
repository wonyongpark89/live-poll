# Live Poll

An audience joins a four-digit room without an account and answers the presenter’s current survey or open-text question. The presenter signs in with Google, edits a question set, advances questions, opens or closes answering, hides results, moderates text, displays a card wall or word cloud, and exports CSV.

Hosting: a dedicated GitHub Pages repository at live.wonyongpark.com. Firebase Authentication and Firestore relay live answers; Firestore must be created in europe-west2 (London). Preserve the single-HTML application and the supplied guide’s light interface. No student names or personal details are requested.

The current implementation strengthens room creation, input validation, per-device response limits, and ownership rules. Device identities remain pseudonymous and are replaced with R1, R2, etc. in CSV exports. A second browser can obtain another device identity.
