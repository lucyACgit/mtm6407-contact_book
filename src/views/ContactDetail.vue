<script>
import { findContact } from '../store.js';

export default {
  computed: {
    contact() {
      return findContact(this.$route.params.id);
    },
  },
};
</script>

<template>
  <template v-if="contact">
    <div class="nav">
      <RouterLink to="/">&lt; Contacts</RouterLink>
      <RouterLink :to="{ name: 'contact-edit', params: { id: contact.id } }">Edit</RouterLink>
    </div>
    <h1>{{ contact.firstName }} {{ contact.lastName }}</h1>

    <div class="detail-row">
      <span class="label">First name: {{ contact.firstName }}</span>
      <span class="label">Last name: {{ contact.lastName }}</span>
      <span class="label">email</span>
      <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>
    </div>
  </template>

  <template v-else>
    <div class="nav">
      <RouterLink to="/">&lt; Contacts</RouterLink>
    </div>
    <h1>Contact not found</h1>
    <p>This contact may have been deleted or the address may be incorrect.</p>
  </template>
</template>
