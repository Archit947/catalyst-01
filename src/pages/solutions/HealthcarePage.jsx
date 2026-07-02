import { Activity } from 'lucide-react';
import SolutionPageTemplate from '../../components/SolutionPageTemplate';

export default function HealthcarePage() {
  return (
    <SolutionPageTemplate
      accent="#e74c3c"
      Icon={Activity}
      title="Healthcare Technology Management"
      tagline="Enabling Better Care Through Technology Excellence"
      intro={[
        'Healthcare technology plays a critical role in clinical outcomes, patient safety, and operational efficiency.',
        'Catalyst helps healthcare organizations maximize the performance, reliability, and lifecycle value of their medical equipment and technology assets.',
        'Our approach combines technical expertise, compliance excellence, and proactive management to support uninterrupted healthcare delivery.',
      ]}
      sections={[{
        items: [
          'Medical Equipment Management',
          'Biomedical Engineering Support',
          'Preventive Maintenance Programs',
          'Technology Lifecycle Management',
          'Compliance & Quality Assurance',
          'Equipment Performance Optimization',
        ],
      }]}
    />
  );
}
