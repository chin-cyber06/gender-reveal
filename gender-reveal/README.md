# Pink or Blue? Gender Reveal Invitation

1. Open index.html in a browser to preview (RSVP saving only works once deployed).
2. Edit names, date and venue in index.html. The countdown target is in script.js.
3. Push this folder to GitHub, import it in Vercel (Framework: Other).
4. Vercel > Storage: add Neon (Postgres, Free plan) and connect it to the project.
5. In the Neon SQL Editor run schema.sql (it also adds the new guess column to an older table).
6. Redeploy, send a test RSVP, then read answers in Neon > Tables > rsvps.
