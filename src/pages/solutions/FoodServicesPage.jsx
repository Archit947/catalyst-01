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
        'Food has the power to shape experiences far beyond the dining table.',
        'It influences wellbeing, productivity, collaboration, recovery, and everyday engagement.',
        'At Catalyst, we partner with organizations to design food environments that combine nutrition, hospitality, operational excellence, and innovation. From corporate workplaces and industrial facilities to hospitals, educational institutions, and guest houses, every dining experience is thoughtfully managed to enhance satisfaction, efficiency, and long-term value.',
        'Great food creates lasting impressions. It energizes workforces, supports patient recovery, enriches learning environments, and strengthens organizational culture.',
      ]}
      sections={[{
        heading: 'Our Food Solutions',
        items: [
          'Workplace Dining',
          'Industrial & Manufacturing Catering',
          'Patient Dining & Healthcare Nutrition',
          'Educational Institution Catering',
          'Cafeterias & Food Courts',
          'Events & Conference Catering',
          'Guest House Dining Management',
        ],
      }]}
      focus="Creating food experiences that nourish, engage, and inspire."
    />
  );
}
