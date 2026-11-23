import { useState } from "react";
import axios from "axios";
import { FaPaperPlane } from "react-icons/fa";
import Section from "./Section";
import TiltCard from "./TiltCard";

const API = import.meta.env.VITE_API_URL || ""; // empty = same origin / Vite proxy
const empty = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState({ type: "", text: "" });
  const [sending, setSending] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus({ type: "", text: "" });
    try {
      const { data } = await axios.post(`${API}/api/contact`, form);
      setStatus({ type: "ok", text: data.message || "Message sent!" });
      setForm(empty);
    } catch (err) {
      setStatus({
        type: "err",
        text: err.response?.data?.error || "Something went wrong. Please try again.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <Section id="contact" number={8} title="Contact Me">
      <TiltCard className="contact-card">
        <form onSubmit={onSubmit}>
          <label>
            Name
            <input name="name" value={form.name} onChange={onChange} placeholder="Your name" required />
          </label>
          <label>
            Email
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={onChange}
              placeholder="you@example.com"
              required
            />
          </label>
          <label>
            Subject
            <input name="subject" value={form.subject} onChange={onChange} placeholder="Subject" required />
          </label>
          <label>
            Message
            <textarea
              name="message"
              rows="5"
              value={form.message}
              onChange={onChange}
              placeholder="Write your message..."
              required
            />
          </label>
          <button className="btn" type="submit" disabled={sending}>
            <FaPaperPlane /> {sending ? "Sending..." : "Submit"}
          </button>
          {status.text && <p className={`status ${status.type}`}>{status.text}</p>}
        </form>
      </TiltCard>
    </Section>
  );
}
