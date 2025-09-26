import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import sgMail from "@sendgrid/mail";

dotenv.config();
const app = express();

app.use(express.json());
app.use(cors({ origin: "http://localhost:5173" })); // allow React frontend

// Configure SendGrid with your API key
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

// Route: POST /api/subscribe
app.post("/api/subscribe", async (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ error: "Email is required" });
  }

  const msg = {
    to: email,
    from: process.env.SENDER_EMAIL, // must be verified in SendGrid
    subject: "🎉 Welcome to Our Newsletter – We're Excited to Have You!",
    text: `Hello,
  
  Thank you for subscribing to our newsletter! We’re thrilled to have you as part of our community. Here’s what you can expect:
  
  ✨ Regular updates on the latest news, trends, and insights  
  📚 Helpful resources, tutorials, and guides  
  🚀 Sneak peeks into upcoming projects and features  
  🤝 Special offers and opportunities to engage with us  
  
  We’re committed to bringing you valuable and inspiring content right to your inbox.  
  
  If you have any questions or suggestions, feel free to reply to this email – we’d love to hear from you.  
  
  Once again, welcome aboard – we’re glad you’re here!
  
  Best regards,  
  The Newsletter Team
  `,
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: auto;">
        <h2 style="color: #2563eb;">🎉 Welcome to Our Newsletter – We're Excited to Have You!</h2>
        <p>Hi there,</p>
        <p>Thank you for subscribing to our newsletter! We’re thrilled to have you as part of our community. Here’s what you can look forward to:</p>
        <ul>
          <li>✨ Regular updates on the latest news, trends, and insights</li>
          <li>📚 Helpful resources, tutorials, and guides</li>
          <li>🚀 Sneak peeks into upcoming projects and features</li>
          <li>🤝 Special offers and opportunities to engage with us</li>
        </ul>
        <p>We’re committed to sending you valuable and inspiring content right to your inbox.</p>
        <p>If you ever have questions or suggestions, simply reply to this email – we’d love to hear from you!</p>
        <p style="margin-top: 20px;">Once again, welcome aboard – we’re glad you’re here!</p>
        <p style="font-weight: bold; color: #2563eb;">– The Newsletter Team</p>
      </div>
    `
  };
  

  try {
    await sgMail.send(msg);
    console.log(`✅ Email sent to ${email}`);
    res.json({ success: true, message: "Welcome email sent!" });
  } catch (error) {
    console.error("❌ Email failed:", error);
    res.status(500).json({ error: "Failed to send email" });
  }
});

// Start server
const PORT = 5001;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
