<script>
import { findContact, saveContact, deleteContact } from '../store.js';

export default {
  data() {
    return { draft: { firstName: '', lastName: '', email: '' }, error: '' };
  },
  computed: {
    // null when creating a new contact, the contact id when editing
    editingId() {
      return this.$route.name === 'contact-edit' ? this.$route.params.id : null;
    },
    missing() {
      return this.editingId !== null && !findContact(this.editingId);
    },
    cancelRoute() {
      return this.editingId === null
        ? '/'
        : { name: 'contact-detail', params: { id: this.editingId } };
    },
  },
  created() {
    const contact = this.editingId === null ? null : findContact(this.editingId);
    if (contact) {
      this.draft = { firstName: contact.firstName, lastName: contact.lastName, email: contact.email };
    }
  },
  methods: {
    submitContact() {
      try {
        const id = saveContact(this.draft, this.editingId);
        this.$router.push({ name: 'contact-detail', params: { id } });
      } catch (error) {
        this.error = error.message;
      }
    },
    removeContact() {
      deleteContact(this.editingId);
      this.$router.push({ name: 'contacts' });
    },
  },
};
</script>

<template>
  <section v-if="missing">
    <div class="nav">
      <RouterLink to="/">&lt; Contacts</RouterLink>
    </div>
    <h1>Contact not found</h1>
    <p>We cannot edit a contact that is no longer here.</p>
  </section>

  <template v-else>
    <div class="nav">
      <RouterLink :to="cancelRoute">&lt; Contacts</RouterLink>
    </div>
    <h1>{{ editingId === null ? 'New Contact' : 'Edit Contact' }}</h1>

    <form class="form-card" @submit.prevent="submitContact">
      <div class="row">
        <input v-model.trim="draft.firstName" name="firstName" placeholder="First Name" aria-label="First name" required />
        <input v-model.trim="draft.lastName" name="lastName" placeholder="Last Name" aria-label="Last name" required />
      </div>
      <div class="row">
        <input v-model.trim="draft.email" type="email" name="email" placeholder="Email" aria-label="Email" required />
      </div>
      <p v-if="error" class="error" role="alert">{{ error }}</p>
      <div class="actions">
        <button type="submit" class="btn">
          {{ editingId === null ? 'Add Contact' : 'Update Contact' }}
        </button>
        <RouterLink :to="cancelRoute">Cancel</RouterLink>
      </div>
    </form>

    <div v-if="editingId !== null" class="delete-wrap">
      <button type="button" class="btn btn-danger" @click="removeContact">Delete Contact</button>
    </div>
  </template>
</template>
