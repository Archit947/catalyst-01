import { Building2 } from 'lucide-react';
import SolutionPageTemplate from '../../components/SolutionPageTemplate';

export default function FacilitiesPage() {
  return (
    <SolutionPageTemplate
      accent="#005191"
      Icon={Building2}
      title="Integrated Facilities Management"
      tagline="Creating Environments That Perform Effortlessly"
      intro={[
        'Exceptional environments rarely happen by chance.',
        'They are built through precision, consistency, and a relentless focus on experience.',
        'Catalyst delivers integrated facility solutions that ensure environments remain safe, efficient, compliant, and future-ready.',
        'By combining technical expertise with service excellence, we help organizations focus on their core priorities while we optimize the environments that support them.',
      ]}
      sections={[
        {
          heading: 'Soft Services',
          items: [
            'Housekeeping & Cleaning',
            'Workplace Support Services',
            'Front Office Management',
            'Pantry & Hospitality Services',
            'Landscaping & Horticulture',
            'Pest Management',
          ],
        },
        {
          heading: 'Technical Services',
          items: [
            'Engineering Operations',
            'Electrical & Mechanical Maintenance',
            'HVAC Management',
            'Building Systems Management',
            'Energy Optimization',
            'Asset Lifecycle Management',
          ],
        },
      ]}
      focus="Creating seamless environments where operations, experiences, and performance come together."
    />
  );
}
