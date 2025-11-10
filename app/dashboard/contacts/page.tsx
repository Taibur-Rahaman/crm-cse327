import { ContactList } from '@/components/contacts/ContactList';

export default function ContactsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Contacts</h1>
      <ContactList />
    </div>
  );
}
