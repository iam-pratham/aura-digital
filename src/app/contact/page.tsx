import { Metadata } from 'next';
import ContactClient from './ContactClient';

export const metadata: Metadata = {
    title: 'Contact | Aura Digital | Growth Agency',
};

export default function Page() {
    return <ContactClient />;
}
