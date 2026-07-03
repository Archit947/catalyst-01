import { Users } from 'lucide-react';
import SolutionPageTemplate from '../../components/SolutionPageTemplate';

export default function WorkforcePage() {
  return (
    <SolutionPageTemplate
      accent="#8e44ad"
      Icon={Users}
      title="Workforce Solutions"
      tagline="Building Capable Teams. Strengthening Business Performance."
      intro={[
        'Behind every successful organization is a workforce equipped to adapt, perform, and grow.',
        'As businesses evolve, finding the right talent is only part of the equation. Sustaining productivity, ensuring compliance, and building workforce resilience require a strategic approach that goes beyond traditional staffing.',
        'At Catalyst, we partner with organizations to develop workforce solutions that align with business objectives, operational demands, and long-term growth.',
        'A strong workforce is one of an organization\'s greatest competitive advantages. The right skills, deployed at the right time, improve operational efficiency, strengthen customer experiences, and support sustainable growth.',
      ]}
      sections={[
        {
          heading: 'Our Staffing Solutions',
          items: [
            'Permanent Staffing',
            'Temporary & Contract Staffing',
            'Industrial Staffing',
            'Corporate Staffing',
            'Workforce Planning & Strategy',
            'Payroll & Compliance Management',
            'Recruitment Process Support',
          ],
        },
      ]}
      focus="Building workforces that drive progress and create lasting organizational impact."
    />
  );
}
