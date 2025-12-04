// src/components/ContactList.jsx
import ContactItem from "./ContactItem";

function ContactList({ contacts, deleteContact }) {
  return (
    <div>
      <h2>Contacts</h2>

      {contacts.length === 0 ? (
        <p>No contacts yet.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {contacts.map((contact, index) => (
            <ContactItem
              key={contact.id}
              number={index + 1}
              contact={contact}
              deleteContact={deleteContact}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default ContactList;
