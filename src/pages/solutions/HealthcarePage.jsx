import { Activity } from 'lucide-react';
import SolutionPageTemplate from '../../components/SolutionPageTemplate';

export default function HealthcarePage() {
  return (
    <SolutionPageTemplate
      accent="#e74c3c"
      Icon={Activity}
      title="Healthcare Technology Management"
      tagline="Technology That Supports Better Care. Expertise That Strengthens Every Hospital."
      intro={[
        'Exceptional healthcare depends on more than advanced medical equipment — it depends on technology that is available, reliable, and expertly managed throughout its lifecycle.',
        'Catalyst partners with healthcare institutions to optimize medical technology, improve operational efficiency, and support clinical teams with intelligent Healthcare Technology Management services.',
        'Through structured asset management, responsive engineering support, and digital service intelligence, we help hospitals maximize equipment performance while enabling safer care, stronger operational control, and better patient outcomes.',
      ]}
      sections={[
        {
          heading: 'Healthcare Technology Services',
          items: [
            'Medical Asset Management',
            'Complaint Management & Rapid Response',
            'Preventive & Corrective Maintenance',
            'Clinical Engineering Support',
            'Lifecycle Management',
            'Smart Healthcare Operations & Digital Dashboards',
          ],
        },
        {
          heading: 'Beyond Healthcare Technology',
          items: [
            'Hospital Consulting & Advisory',
            'Healthcare Project Planning & Execution',
            'Integrated Food & Facility Management',
            'Infection-Control Support',
            'Patient Dining & Nutrition Services',
            'NABH & JCI Aligned Support Practices',
          ],
        },
      ]}
      focus="Supporting environments where care, trust, and excellence come together."
    />
  );
}
