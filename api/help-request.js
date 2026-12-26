const { Resend } = require("resend");

const escapeHTML = (value = "") =>
  String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  try {
    const data = req.body;

    // Spam protection
    if (data.website) {
      return res.status(200).json({ success: true });
    }

    if (
      !data.requesterName ||
      !data.requesterEmail ||
      !data.helpFor ||
      !data.helpCategory ||
      !data.urgency ||
      !data.description ||
      data.consent !== "Yes"
    ) {
      return res.status(400).json({
        error: "Please complete all required fields."
      });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    const fields = {
      "Requester's Name": data.requesterName,
      "Email": data.requesterEmail,
      "Phone": data.requesterPhone,
      "Preferred Contact": data.preferredContact,
      "Request For": data.helpFor,
      "Person's Name": data.personName,
      "Relationship": data.relationship,
      "Person's Age": data.personAge,
      "Person's Location": data.personLocation,
      "Support Category": data.helpCategory,
      "Urgency": data.urgency,
      "Availability": data.availability,
      "Description": data.description,
      "Consent": data.consent
    };

    const emailHTML = Object.entries(fields)
      .map(([label, value]) => `
        <div style="margin-bottom:15px;">
          <strong>${escapeHTML(label)}</strong>
          <p>${escapeHTML(value || "Not provided")}</p>
        </div>
      `)
      .join("");

    const { error } = await resend.emails.send({
      from: "One Crew One Mission <onboarding@resend.dev>",
      to: ["nightgamingninja12@gmail.com"],
      subject: "New Support Request - One Crew One Mission",
      html: `
        <div style="font-family:Arial,sans-serif;">
          <h2>New Support Request Received</h2>
          <p>A new support request has been submitted through your website.</p>
          ${emailHTML}
          <hr />
          <p>One Crew. One Mission. One Humanity.</p>
        </div>
      `
    });

    if (error) {
      console.error("Resend error:", error);

      return res.status(500).json({
        error: "Unable to send your request. Please try again."
      });
    }

    return res.status(200).json({
      success: true
    });

  } catch (error) {
    console.error("Server error:", error);

    return res.status(500).json({
      error: "Something went wrong. Please try again."
    });
  }
};
