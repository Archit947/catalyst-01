import { Zap } from 'lucide-react';
import SolutionPageTemplate from '../../components/SolutionPageTemplate';

export default function InfrastructurePage() {
  return (
    <SolutionPageTemplate
      accent="#27ae60"
      Icon={Zap}
      title="Infrastructure Solutions"
      tagline="Supporting the Foundations of Growth"
      intro={[
        'Infrastructure is more than physical assets.',
        'It is the foundation that enables economic activity, community development, connectivity, and progress.',
        'Catalyst supports critical infrastructure through integrated operational solutions designed to improve reliability, efficiency, and long-term resilience.',
        'From industrial environments to public infrastructure ecosystems, we help create foundations that perform today and adapt for tomorrow.',
      ]}
      sections={[{
        items: [
          'Infrastructure Operations Support',
          'Asset Maintenance & Management',
          'Utility Services',
          'Project Support Solutions',
          'Smart Infrastructure Services',
          'Sustainability & Environmental Programs',
        ],
      }]}
      focus="Strengthening the systems that keep organizations and communities moving forward."
    />
  );
}
