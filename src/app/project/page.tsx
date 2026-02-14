import { Metadata } from 'next';
import ProjectClient from './ProjectClient';

export const metadata: Metadata = {
    title: 'Project | Aura Digital | Growth Agency',
};

export default function Page() {
    return <ProjectClient />;
}
