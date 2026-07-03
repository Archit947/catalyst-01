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
        'A well-managed facility does more than support daily operations — it shapes first impressions, strengthens productivity, protects assets, and enhances every experience within it.',
        'At Catalyst, Facility Management is approached as a strategic function that keeps workplaces, healthcare facilities, industrial sites, educational campuses, and commercial properties operating at their best.',
        'By combining operational expertise, smart technology, and a hospitality-driven mindset, we deliver environments that are safe, efficient, welcoming, and ready to meet the demands of a rapidly evolving world.',
      ]}
      sections={[
        {
          heading: 'Soft Services',
          items: [
            'Housekeeping & Professional Cleaning',
            'Front Office & Reception Management',
            'Pantry & Workplace Hospitality Services',
            'Landscaping & Horticulture',
            'Pest Management',
            'Commercial Property Management',
          ],
        },
        {
          heading: 'Technical Services',
          items: [
            'Engineering Operations & Maintenance',
            'Electrical & Mechanical Systems',
            'HVAC Management',
            'Building Systems Management',
            'Energy Optimization',
            'Asset Lifecycle Management',
            'Smart Facility Operations & Digital Audits',
          ],
        },
      ]}
      focus="Creating seamless environments where operations, experiences, and performance come together."
    />
  );
}
