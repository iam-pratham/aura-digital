import { Metadata } from 'next';
import HomeClient from './HomeClient';

export const metadata: Metadata = {
    title: 'Aura Digital | Growth Agency',
};

export default function Page() {
    return <HomeClient />;
}
