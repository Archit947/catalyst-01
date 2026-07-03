import { Zap } from 'lucide-react';
import SolutionPageTemplate from '../../components/SolutionPageTemplate';

export default function InfrastructurePage() {
  return (
    <SolutionPageTemplate
      accent="#27ae60"
      Icon={Zap}
      title="Infrastructure Solutions"
      tagline="Building Foundations for Progress. Delivering Infrastructure That Endures."
      intro={[
        'Infrastructure is more than construction — it is the foundation of growth, operational excellence, and long-term success.',
        'Every project has the potential to shape how organizations operate, collaborate, and evolve.',
        'At Catalyst, we bring together engineering expertise, disciplined project execution, and practical insight to develop infrastructure that is functional, resilient, and built for the future.',
        'From industrial facilities and commercial developments to healthcare institutions and corporate campuses, our integrated approach ensures every project is delivered with precision, quality, and a clear focus on operational readiness.',
      ]}
      sections={[{
        heading: 'Our Infrastructure Solutions',
        items: [
          'Construction Services',
          'Industrial Infrastructure',
          'Commercial Infrastructure',
          'Healthcare Infrastructure',
          'Institutional Infrastructure',
          'Interior Fit-outs & Renovation',
          'Project Management',
          'MEP Engineering & Commissioning',
        ],
      }]}
      focus="Strengthening the systems that keep organizations and communities moving forward."
    />
  );
}
