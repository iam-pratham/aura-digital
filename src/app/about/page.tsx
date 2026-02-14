import { Metadata } from 'next';
import AboutClient from './AboutClient';

export const metadata: Metadata = {
    title: 'About | Aura Digital | Growth Agency',
};

export default function Page() {
    return <AboutClient />;
}
