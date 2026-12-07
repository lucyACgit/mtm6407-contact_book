const STORAGE_KEY = "contact-book-contacts-v1";

export function loadContacts(samples) {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (saved === null) {
    const contacts = samples.map((contact) => ({ ...contact }));
    return { contacts, status: saveContacts(contacts) };
  }

  try {
    const contacts = JSON.parse(saved);
    if (!Array.isArray(contacts))
      throw new Error("Saved contacts are not a list.");
    return { contacts, status: "" };
  } catch {
    return {
      contacts: samples.map((contact) => ({ ...contact })),
      status: "Saved data could not be loaded. Showing samples.",
    };
  }
}

export function saveContacts(contacts) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
    return "";
  } catch {
    return "Changes could not be saved in this browser.";
  }
}
