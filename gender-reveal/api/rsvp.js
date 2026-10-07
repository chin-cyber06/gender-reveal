const { neon } = require("@neondatabase/serverless");

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { name, attending, guess, comments, website } = req.body || {};
  if (website) return res.status(200).json({ ok: true }); // honeypot: bots

  const cleanName = String(name || "").trim().slice(0, 100);
  const cleanComments = String(comments || "").trim().slice(0, 500);
  if (!cleanName || !["yes", "no"].includes(attending)) {
    return res.status(400).json({ error: "Invalid input" });
  }
  const coming = attending === "yes";
  const bet = ["boy", "girl"].includes(guess) ? guess : null;

  try {
    const sql = neon(process.env.DATABASE_URL);
    await sql`INSERT INTO rsvps (name, attending, guess, comments)
              VALUES (${cleanName}, ${coming}, ${bet}, ${cleanComments})`;
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
};
