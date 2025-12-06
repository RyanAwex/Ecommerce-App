import React, { useState } from "react";
import "./styles/Support.css";
import { Link } from "react-router";

const faqs = [
  {
    question: "How can I track my order?",
    answer:
      "You can track your order by logging into your account and visiting the 'My Orders' section.",
  },
  {
    question: "What is your return policy?",
    answer:
      "We accept returns within 30 days of delivery. Please visit our Returns page for more details.",
  },
  {
    question: "How do I contact customer support?",
    answer:
      "You can contact us using the form below or email us at support@ecommerce.com.",
  },
  {
    question: "Can I change my shipping address after placing an order?",
    answer:
      "Shipping addresses can be changed within 2 hours of placing the order by contacting support.",
  },
];

export default function Support() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleToggle = (idx) => {
    setActiveIndex(activeIndex === idx ? null : idx);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // Here you would send the form data to your backend
  };

  return (
    <>
      <header className="acc-ck-header">
        <Link to={"/"} className="acc-ck-header-title">
          APPLE.
        </Link>
      </header>
      <div className="support-container">
        <h1>Support Center</h1>
        <div className="support-content">
          <section className="faq-section">
            <h2>Frequently Asked Questions</h2>
            <ul className="faq-list">
              {faqs.map((faq, idx) => (
                <li key={idx} className="faq-item">
                  <button
                    className="faq-question"
                    onClick={() => handleToggle(idx)}
                    aria-expanded={activeIndex === idx}
                  >
                    <span>{faq.question}</span>
                    <span className="faq-icon">
                      {activeIndex === idx ? "-" : "+"}
                    </span>
                  </button>
                  <div
                    className={`faq-answer ${
                      activeIndex === idx ? "open" : ""
                    }`}
                  >
                    <p>{faq.answer}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
          <section className="contact-section">
            <h2>Contact Us</h2>
            {submitted ? (
              <div className="support-success">
                Thank you for reaching out! We'll get back to you soon.
              </div>
            ) : (
              <form className="support-form" onSubmit={handleSubmit}>
                <label>
                  Name
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </label>
                <label>
                  Email
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </label>
                <label>
                  Message
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </label>
                <button type="submit">Send Message</button>
              </form>
            )}
            <div className="support-contact-info">
              <h3>Other ways to reach us:</h3>
              <p>Email: apple@example.com</p>
              <p>Phone: +1 (800) 123-4567</p>
              <p>Live Chat: Available 9am - 6pm (Mon-Fri)</p>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
