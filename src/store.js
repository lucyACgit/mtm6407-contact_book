import { reactive } from "vue";
import { sampleContacts } from "./contacts.js";
import { loadContacts, saveContacts } from "./storage.js";

const loaded = loadContacts(sampleContacts);

export const store = reactive({
  contacts: loaded.contacts,
  status: loaded.status,
});

function persist() {
  store.status = saveContacts(store.contacts);
}

export function findContact(id) {
  return store.contacts.find((contact) => contact.id === id) || null;
}

export function saveContact(draft, editingId) {
  if (!draft.firstName || !draft.lastName || !draft.email) {
    throw new Error("First name, last name, and email are required.");
  }

  const fields = {
    firstName: draft.firstName,
    lastName: draft.lastName,
    email: draft.email,
  };

  if (editingId === null) {
    const id = crypto.randomUUID();
    store.contacts.push({ id, ...fields });
    persist();
    return id;
  }

  const contact = findContact(editingId);
  if (!contact) throw new Error("This contact no longer exists.");
  Object.assign(contact, fields);
  persist();
  return editingId;
}

export function deleteContact(id) {
  store.contacts = store.contacts.filter((contact) => contact.id !== id);
  persist();
}
