import { Users } from 'lucide-react';
import SolutionPageTemplate from '../../components/SolutionPageTemplate';

export default function WorkforcePage() {
  return (
    <SolutionPageTemplate
      accent="#8e44ad"
      Icon={Users}
      title="Workforce Solutions"
      tagline="Unlocking Potential Through Talent"
      intro={[
        'Behind every successful organization is a capable and empowered workforce.',
        'As business needs evolve, organizations require workforce solutions that are flexible, scalable, and aligned with changing operational priorities.',
        'Catalyst connects organizations with the talent, expertise, and workforce capabilities needed to drive productivity and sustainable growth.',
      ]}
      sections={[{
        items: [
          'Staffing Solutions',
          'Workforce Deployment',
          'Contract Staffing',
          'Specialized Talent Support',
          'Workforce Management',
          'Recruitment Support',
          'Resource Planning',
        ],
      }]}
    />
  );
}
