import { Utensils } from 'lucide-react';
import SolutionPageTemplate from '../../components/SolutionPageTemplate';

export default function FoodServicesPage() {
  return (
    <SolutionPageTemplate
      accent="#f0b454"
      Icon={Utensils}
      title="Food Services"
      tagline="Nourishing Experiences. Enabling Performance."
      intro={[
        'Food has the power to do more than satisfy hunger.',
        'It influences well-being, productivity, engagement, and everyday experiences.',
        'Catalyst creates dining environments that bring together nutrition, quality, sustainability, and innovation to support healthier lifestyles and stronger communities.',
        'From workplaces and healthcare environments to educational institutions and industrial facilities, we design food experiences that create value far beyond the plate.',
      ]}
      sections={[{
        items: [
          'Workplace Dining Solutions',
          'Healthcare & Patient Nutrition Services',
          'Industrial & Manufacturing Catering',
          'Institutional Food Services',
          'Specialty Dining Concepts',
          'Nutrition & Wellness Programs',
          'Sustainable Food Operations',
        ],
      }]}
      focus="Creating food experiences that nourish, engage, and inspire."
    />
  );
}
