const { Resend } = require("resend");

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);

    const data = req.body;

    const { error } = await resend.emails.send({
      from: "One Crew One Mission <onboarding@resend.dev>",
      to: ["nightgamingninja12@gmail.com"],
      subject: "New Support Request - One Crew One Mission",
      html: `
        <h2>New Support Request</h2>
        <p><strong>Name:</strong> ${data.name || ""}</p>
        <p><strong>Email:</strong> ${data.email || ""}</p>
        <p><strong>Help For:</strong> ${data.helpFor || ""}</p>
        <p><strong>Message:</strong> ${data.message || ""}</p>
      `
    });

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    return res.status(200).json({ success: true });

  } catch (error) {
    return res.status(500).json({ error: "Email sending failed." });
  }
};
