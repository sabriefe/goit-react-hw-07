import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchContacts } from "../../redux/contactsOps";
import { selectFilteredContacts } from "../../redux/contactsSlice";
import Contacts from "../Contacts/Contacts";
import css from "./ContactList.module.css";
const ContactList = () => {
  const dispatch = useDispatch();

  const contacts = useSelector(selectFilteredContacts);
  const loading = useSelector((state) => state.contacts.loading);
  const error = useSelector((state) => state.contacts.error);

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  return (
    <>
      {loading && <p>Data loading</p>}

      <ul className={css.list}>
        {contacts.map((contact) => (
          <Contacts key={contact.id} contact={contact} />
        ))}
      </ul>

      {error && <p>{error}</p>}
    </>
  );
};

export default ContactList;
