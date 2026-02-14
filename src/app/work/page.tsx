import { Metadata } from 'next';
import WorkClient from './WorkClient';

export const metadata: Metadata = {
    title: 'Work | Aura Digital | Growth Agency',
};

export default function Page() {
    return <WorkClient />;
}
