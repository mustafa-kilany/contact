// src/components/ContactItem.jsx
function ContactItem({ number, contact, deleteContact }) {
  return (
    <li
      style={{
        marginBottom: "8px",
        display: "flex",
        justifyContent: "center",
        gap: "10px",
      }}
    >
      <span>{number}.</span>
      <span>{contact.name}</span>
      <span>({contact.email})</span>
      <button onClick={() => deleteContact(contact.id)}>Delete</button>
    </li>
  );
}

export default ContactItem;
