
import images from '@/assets/images/images';
import { ImageSourcePropType } from 'react-native';



interface Plan {
  name: string;
  price: string;
  icon: ImageSourcePropType;
  group: string;
}

interface RawPlan {
  variation_id: number;
  service_name: string;
  service_id: string;
  package_bouquet: string;
  price: number;
  price_formatted: string;
  availability: string;
}

export function mapCablePlansToPlans(rawPlans: RawPlan[]): Plan[] {
  return rawPlans.map(plan => ({
    name: plan.package_bouquet,
    price: plan.price_formatted,
    icon: images[plan.service_id as keyof typeof images] as ImageSourcePropType,
    group: plan.package_bouquet[0]?.toUpperCase() || '#'  // Group by first letter of name
  }));
}
