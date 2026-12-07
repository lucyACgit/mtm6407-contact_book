<script>
import { store } from '../store.js';

export default {
  data() {
    return { store, search: '' };
  },
  computed: {
    // filter by first and last name, then sort alphabetically by last name
    visibleContacts() {
      const query = this.search.trim().toLowerCase();
      return this.store.contacts
        .filter((contact) =>
          `${contact.firstName} ${contact.lastName}`.toLowerCase().includes(query))
        .sort((a, b) =>
          a.lastName.localeCompare(b.lastName, undefined, { sensitivity: 'base' }) ||
          a.firstName.localeCompare(b.firstName, undefined, { sensitivity: 'base' }));
    },
  },
};
</script>

<template>
  <div class="nav">
    <RouterLink :to="{ name: 'contact-new' }" class="plus" aria-label="New contact">+</RouterLink>
  </div>
  <h1>Contacts</h1>
  <input v-model="search" class="search" type="search" placeholder="Search" aria-label="Search contacts" />
  <ul class="contact-list">
    <li v-for="contact in visibleContacts" :key="contact.id">
      <RouterLink :to="{ name: 'contact-detail', params: { id: contact.id } }">
        {{ contact.firstName }} {{ contact.lastName }}
      </RouterLink>
    </li>
    <li v-if="visibleContacts.length === 0" class="empty">
      No matching contacts. Try another search or add a contact.
    </li>
  </ul>
</template>
