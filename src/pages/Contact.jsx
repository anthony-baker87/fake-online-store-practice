import { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thanks for contacting us! (This is just a demo.)");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="contact-page">
      <h1>Contact Us</h1>
      <p>
        Have a question, comment, or just want to say hi? Fill out the form
        below and our friendly (and fictional) team will get back to you as soon
        as possible.
      </p>

      <form onSubmit={handleSubmit} className="contact-form">
        <label>
          Name:
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Email:
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Message:
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            required
          />
        </label>

        <button type="submit">Send Message</button>
      </form>

      <style>{`
        .contact-page {
          max-width: 600px;
          margin: 40px auto;
          padding: 0 20px;
          font-family: Arial, sans-serif;
        }
        .contact-page h1 {
          font-size: 2rem;
          margin-bottom: 10px;
          color: #222;
        }
        .contact-page p {
          margin-bottom: 20px;
          color: #444;
        }
        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
        .contact-form label {
          display: flex;
          flex-direction: column;
          font-weight: bold;
          color: #333;
        }
        .contact-form input,
        .contact-form textarea {
          margin-top: 5px;
          padding: 8px;
          font-size: 1rem;
          border: 1px solid #ccc;
          border-radius: 4px;
          background: white;
          color: black;
        }
        .contact-form textarea {
          resize: vertical;
          min-height: 100px;
        }
        .contact-form button {
          background-color: #222;
          color: #fff;
          padding: 10px 15px;
          border: none;
          border-radius: 4px;
          cursor: pointer;
        }
        .contact-form button:hover {
          background-color: #444;
        }
      `}</style>
    </div>
  );
};

export default Contact;
