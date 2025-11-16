import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Leaf, Award, HeartPulse } from 'lucide-react';

const features = [
  {
    icon: <Leaf className="h-8 w-8 text-primary" />,
    title: '100% Natural',
    description: 'No additives, no preservatives. Just pure, wholesome goodness straight from nature.',
  },
  {
    icon: <Award className="h-8 w-8 text-primary" />,
    title: 'Premium Quality',
    description: 'We carefully select the finest nuts to ensure superior taste, texture, and freshness.',
  },
  {
    icon: <HeartPulse className="h-8 w-8 text-primary" />,
    title: 'Nutritional Benefits',
    description: 'Packed with essential nutrients, our nuts are a delicious way to boost your health.',
  },
];

export function ProductFeatures() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Why Choose Natural Bites?</h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Experience the difference that true quality and natural ingredients make.
        </p>
      </div>
      <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
        {features.map((feature) => (
          <Card key={feature.title} className="text-center">
            <CardHeader className="items-center">
              {feature.icon}
              <CardTitle>{feature.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{feature.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
