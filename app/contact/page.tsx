import React from 'react';
import { ContactHero } from '../components/contact/ContactHero';
import { ContactForm } from '../components/contact/ContactForm';

export default function ContactPage() {
  return (
    <div className="w-full bg-white">
      <ContactHero />
      <ContactForm />
    </div>
  );
}

