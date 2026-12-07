import { createRouter, createWebHashHistory } from 'vue-router';
import ContactList from './views/ContactList.vue';
import ContactDetail from './views/ContactDetail.vue';
import ContactForm from './views/ContactForm.vue';
import NotFound from './views/NotFound.vue';

export const routes = [
  { path: '/', name: 'contacts', component: ContactList },
  { path: '/contacts/new', name: 'contact-new', component: ContactForm },
  { path: '/contacts/:id', name: 'contact-detail', component: ContactDetail },
  { path: '/contacts/:id/edit', name: 'contact-edit', component: ContactForm },
  { path: '/:pathMatch(.*)*', component: NotFound },
];

export default createRouter({ history: createWebHashHistory(), routes });
