import { useState, useEffect } from "react";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";

function App() {
  const [contacts, setContacts] = useState([]);

  const addContact = (newContact) => {
    setContacts([...contacts, newContact]);
  };
const deleteContact = (id) => {
  setContacts(contacts.filter(c => c.id !== id));
};


  useEffect(() => {
    console.log("App mounted ");
  }, []);

  useEffect(() => {
    console.log("Contacts changed:", contacts);
  }, [contacts]);

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Simple Contact Manager</h1>
      <ContactForm addContact={addContact} />
      <ContactList contacts={contacts} deleteContact={deleteContact} />
    </div>
  );
}

export default App;
