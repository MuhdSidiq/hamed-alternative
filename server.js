/* =========================================
   server.js - Backend using Resend
   ========================================= */
import express from "express";
import { Resend } from "resend";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import crypto from "crypto";

const app = express();
const PORT = 3000;

// Initialize Resend with YOUR specific API Key
const resend = new Resend("re_V9r4iPwM_DccsF8vTqpHuQwpKkCuN4VXu");

// Middleware
app.use(cors());
app.use(express.json());

// Serve your HTML files
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(__dirname));

// ---- In-memory OTP store (email → { code, expiresAt }) ----
const otpStore = new Map();
const OTP_TTL_MS = 10 * 60 * 1000; // 10 minutes

// ---- POST /send-otp ----
app.post("/send-otp", async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: "Email is required." });

  const code = String(crypto.randomInt(100000, 999999));
  otpStore.set(email, { code, expiresAt: Date.now() + OTP_TTL_MS });

  try {
    const { error } = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: ["s.hamed1833@gmail.com"],
      subject: "Your Abedeen Academy Verification Code",
      html: `
        <div style="font-family: sans-serif; padding: 30px; max-width: 480px; margin: auto;">
          <h2 style="color: #0A2540;">Verify Your Email</h2>
          <p style="color: #425466;">Use the code below to complete your submission. It expires in 10 minutes.</p>
          <div style="font-size: 40px; font-weight: bold; letter-spacing: 10px; color: #7931B4; padding: 20px; background: #F0EAFA; border-radius: 12px; text-align: center; margin: 20px 0;">
            ${code}
          </div>
          <p style="color: #9ca3af; font-size: 13px;">If you did not request this, please ignore this email.</p>
        </div>
      `,
    });
    if (error) {
  console.error("FULL Resend Error:", JSON.stringify(error, null, 2));
  return res.status(500).json({ error });
}
    return res.status(200).json({ success: true });
  } catch (err) {
    console.error("Server Error (send-otp):", err);
    return res.status(500).json({ error: err.message });
  }
});

// ---- POST /verify-otp ----
app.post("/verify-otp", (req, res) => {
  const { email, otp } = req.body;
  if (!email || !otp) return res.status(400).json({ error: "Email and OTP are required." });

  const record = otpStore.get(email);
  if (!record) return res.status(400).json({ error: "No OTP found for this email. Please request a new one." });
  if (Date.now() > record.expiresAt) {
    otpStore.delete(email);
    return res.status(400).json({ error: "OTP has expired. Please request a new one." });
  }
  if (record.code !== String(otp)) {
    return res.status(400).json({ error: "Incorrect code. Please try again." });
  }

  otpStore.delete(email); // One-time use
  return res.status(200).json({ success: true });
});

// ---- POST /book-tour ----
app.post("/book-tour", async (req, res) => {
  const { name, phone, email, date, time } = req.body;

  try {
    const { data, error } = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: ["s.hamed1833@gmail.com"],
      reply_to: email,
      subject: `New Tour Booking — ${date} at ${time}`,
      html: `
        <div style="font-family: sans-serif; padding: 20px;">
          <h2>New Tour Booking</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Date:</strong> ${date}</p>
          <p><strong>Time:</strong> ${time}</p>
        </div>
      `,
    });
    if (error) {
      console.error("Resend Book-Tour Error:", error);
      return res.status(500).json({ error });
    }
    // Also send a confirmation email to the visitor
    await resend.emails.send({
      from: "onboarding@resend.dev",
      to: [email],
      subject: "Your Abedeen Academy Tour is Confirmed",
      html: `
        <div style="font-family: sans-serif; padding: 30px; max-width: 480px; margin: auto;">
          <h2 style="color: #0A2540;">Tour Confirmed!</h2>
          <p style="color: #425466;">Hi ${name}, your campus tour has been booked. Here are the details:</p>
          <div style="background: #F0EAFA; border-radius: 12px; padding: 20px; margin: 20px 0;">
            <p style="margin: 4px 0;"><strong>Date:</strong> ${date}</p>
            <p style="margin: 4px 0;"><strong>Time:</strong> ${time}</p>
            <p style="margin: 4px 0;"><strong>Campus:</strong> Persiaran Garden Residence 2, Cyberjaya, 63000 Cyberjaya, Selangor</p>
          </div>
          <p style="color: #425466;">Our team will be in touch if anything changes. We look forward to welcoming you!</p>
        </div>
      `,
    });
    return res.status(200).json({ success: true, data });
  } catch (err) {
    console.error("Server Error (book-tour):", err);
    return res.status(500).json({ error: err.message });
  }
});

// ---- POST /send-email (contact form) ----
app.post("/send-email", async (req, res) => {
  const { name, phone, email, message } = req.body;

  try {
    const { data, error } = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: ["s.hamed1833@gmail.com"],
      reply_to: email,
      subject: `New Inquiry from ${name}`,
      html: `
        <div style="font-family: sans-serif; padding: 20px;">
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Email:</strong> ${email}</p>
          <br/>
          <p><strong>Message:</strong></p>
          <div style="background-color: #f3f4f6; padding: 15px; border-radius: 8px;">
            ${message}
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("Resend Error:", error);
      return res.status(500).json({ error });
    }

    console.log("Email Sent Successfully:", data);
    return res.status(200).json({ success: true, data });
  } catch (error) {
    console.error("Server Error:", error);
    return res.status(500).json({ error: error.message });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
