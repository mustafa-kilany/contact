// src/components/ContactForm.jsx
import { useState } from "react";

function ContactForm({ addContact }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // no validation, just create an object and send it up
    const newContact = {
      id: Date.now(),
      name,
      email,
    };

    addContact(newContact);

    // clear inputs (optional but nice)
    setName("");
    setEmail("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <div style={{ marginBottom: "10px" }}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: "6px", width: "200px" }}
        />
      </div>

      <div style={{ marginBottom: "10px" }}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ padding: "6px", width: "200px" }}
        />
      </div>

      <button type="submit" style={{ padding: "6px 12px" }}>
        Add Contact
      </button>
    </form>
  );
}

export default ContactForm;
