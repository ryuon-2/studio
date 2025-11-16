import { Product, Testimonial } from './types';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string) => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  if (!image) {
    // This is a developer-facing error, so we can leave it as a thrown error.
    throw new Error(`Image with id "${id}" not found in placeholder-images.json.`);
  }
  return image;
};

export const products: Product[] = [
  {
    id: 'prod-1',
    name: 'Almonds Taper',
    description: 'Crisp, fresh almonds in a reusable taper jar.',
    price: 12.99,
    image: getImage('almonds-taper'),
    sizes: ['150g', '300g', '500g'],
    type: 'Taper',
  },
  {
    id: 'prod-2',
    name: 'Walnuts Bag',
    description: 'Rich and earthy walnuts, perfect for baking or snacking.',
    price: 9.99,
    image: getImage('walnuts-bag'),
    sizes: ['200g', '400g'],
    type: 'Bag',
  },
  {
    id: 'prod-3',
    name: 'Cashews Taper',
    description: 'Creamy, premium cashews in our signature taper jar.',
    price: 14.99,
    image: getImage('cashews-taper'),
    sizes: ['150g', '300g', '500g'],
    type: 'Taper',
  },
  {
    id: 'prod-4',
    name: 'Mixed Nuts Bag',
    description: 'A delicious and healthy assortment of our finest nuts.',
    price: 11.99,
    image: getImage('mixed-nuts-bag'),
    sizes: ['250g', '500g'],
    type: 'Bag',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Sarah J.',
    quote: 'The freshest nuts I have ever tasted! The quality is outstanding and the packaging is beautiful. Will definitely order again.',
    image: getImage('customer-1'),
    rating: 5,
  },
  {
    id: 'test-2',
    name: 'Michael B.',
    quote: 'Natural Bites is my go-to for healthy snacks. The mixed nuts bag is my favorite. Fast delivery and great customer service!',
    image: getImage('customer-2'),
    rating: 5,
  },
  {
    id: 'test-3',
    name: 'Emily R.',
    quote: 'I love the taper jars! They look so elegant in my pantry. The almonds are incredibly crunchy and delicious. Highly recommended.',
    image: getImage('customer-3'),
    rating: 5,
  },
];
