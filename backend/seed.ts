import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const baseCars = [
  {
    make: 'Toyota',
    model: 'Camry',
    variant: 'LE',
    price: 26000,
    bodyType: 'Sedan',
    mileage: 32,
    safetyRating: 5,
    description: 'A reliable and fuel-efficient family sedan with excellent safety ratings.',
    imageUrl: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=800&q=80',
    reviews: {
      create: [
        { rating: 5, comment: 'Very reliable!', author: 'John Doe' },
        { rating: 4, comment: 'Comfortable ride.', author: 'Jane Smith' },
      ],
    },
  },
  {
    make: 'Honda',
    model: 'CR-V',
    variant: 'EX',
    price: 30000,
    bodyType: 'SUV',
    mileage: 29,
    safetyRating: 5,
    description: 'A spacious and versatile compact SUV perfect for families.',
    imageUrl: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80',
    reviews: {
      create: [
        { rating: 5, comment: 'Great space for kids.', author: 'Alice Brown' },
      ],
    },
  },
  {
    make: 'Ford',
    model: 'Mustang',
    variant: 'GT',
    price: 45000,
    bodyType: 'Coupe',
    mileage: 18,
    safetyRating: 4,
    description: 'A classic American muscle car with thrilling performance.',
    imageUrl: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80',
    reviews: {
      create: [
        { rating: 5, comment: 'Amazing V8 sound!', author: 'Mike Johnson' },
      ],
    },
  },
  {
    make: 'Volkswagen',
    model: 'Golf',
    variant: 'GTI',
    price: 31000,
    bodyType: 'Hatchback',
    mileage: 27,
    safetyRating: 5,
    description: 'A sporty and practical hatchback with premium interior.',
    imageUrl: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=800&q=80',
  },
  {
    make: 'Tesla',
    model: 'Model 3',
    variant: 'Long Range',
    price: 47000,
    bodyType: 'Sedan',
    mileage: 130, // MPGe
    safetyRating: 5,
    description: 'An innovative electric vehicle with cutting-edge tech.',
    imageUrl: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=800&q=80',
    reviews: {
      create: [
        { rating: 5, comment: 'Never buying gas again.', author: 'Elon Fan' },
      ],
    },
  },
  {
    make: 'Subaru',
    model: 'Outback',
    variant: 'Premium',
    price: 32000,
    bodyType: 'SUV',
    mileage: 26,
    safetyRating: 5,
    description: 'A rugged and capable crossover with standard all-wheel drive.',
    imageUrl: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
  },
  {
    make: 'Mazda',
    model: 'CX-5',
    variant: 'Turbo',
    price: 35000,
    bodyType: 'SUV',
    mileage: 24,
    safetyRating: 5,
    description: 'A stylish compact SUV with engaging driving dynamics.',
    imageUrl: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=800&q=80',
  }
];

const generatedCars = Array.from({ length: 43 }).map((_, i) => ({
  make: ['Toyota', 'Honda', 'Ford', 'Chevrolet', 'Nissan', 'Hyundai', 'Kia', 'Volkswagen', 'BMW', 'Mercedes-Benz'][i % 10],
  model: `Series ${Math.floor(i / 10) + 1} Model ${String.fromCharCode(65 + (i % 26))}`,
  variant: ['LE', 'EX', 'GT', 'Premium', 'Sport'][i % 5],
  price: 20000 + (i * 500) + (i % 3 * 1500),
  bodyType: ['Sedan', 'SUV', 'Coupe', 'Hatchback', 'Truck'][i % 5],
  mileage: 20 + (i % 20),
  safetyRating: (i % 3) === 0 ? 4 : 5,
  description: 'An excellent choice providing great value and reliability for everyday driving.',
  imageUrl: [
    'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=800&q=80'
  ][i % 7]
}));

const extraAngles = [
  'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=800&q=80'
];

const cars = [...baseCars, ...generatedCars].map((car, index) => ({
  ...car,
  images: {
    create: [
      { url: extraAngles[index % 6] },
      { url: extraAngles[(index + 1) % 6] },
      { url: extraAngles[(index + 2) % 6] },
      { url: extraAngles[(index + 3) % 6] }
    ]
  }
}));

async function main() {
  console.log('Clearing database...');
  await prisma.review.deleteMany();
  await prisma.carImage.deleteMany();
  await prisma.shortlist.deleteMany();
  await prisma.car.deleteMany();

  console.log('Seeding database...');
  for (const car of cars) {
    await prisma.car.create({
      data: car,
    });
  }
  console.log('Database seeded successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
