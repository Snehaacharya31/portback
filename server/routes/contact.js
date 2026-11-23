const express = require("express");
const nodemailer = require("nodemailer");
const mongoose = require("mongoose");
const Message = require("../models/Message");

const router = express.Router();

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// POST /api/contact
router.post("/", async (req, res) => {
  const { name, email, subject, message } = req.body || {};

  if (!name || !email || !subject || !message)
    return res.status(400).json({ ok: false, error: "All fields are required." });
  if (!emailOk(email)) return res.status(400).json({ ok: false, error: "Please enter a valid email." });

  // 1) Save in MongoDB (best effort - never blocks the email)
  if (mongoose.connection.readyState === 1) {
    try {
      await Message.create({ name, email, subject, message });
    } catch (err) {
      console.error("Mongo save failed:", err.message);
    }
  }

  // 2) Send the mail through Gmail
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.RECEIVER_EMAIL || process.env.EMAIL_USER,
      replyTo: `"${name.replace(/"/g, "")}" <${email}>`,
      subject: `Portfolio: ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
      html: `
        <h2>New message from your portfolio</h2>
        <p><b>Name:</b> ${esc(name)}</p>
        <p><b>Email:</b> ${esc(email)}</p>
        <p><b>Subject:</b> ${esc(subject)}</p>
        <p><b>Message:</b></p>
        <p>${esc(message).replace(/\n/g, "<br/>")}</p>`,
    });

    res.json({ ok: true, message: "Message sent successfully!" });
  } catch (err) {
    console.error("Mail failed:", err.message);
    res.status(500).json({ ok: false, error: "Could not send the email. Please try again later." });
  }
});

module.exports = router;
