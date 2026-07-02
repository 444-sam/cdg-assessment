import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

// GET all cars (with basic filtering)
app.get('/api/cars', async (req, res) => {
  const { make, bodyType, maxPrice, userId } = req.query;
  
  const filters: any = {};
  if (make) filters.make = String(make);
  if (bodyType) filters.bodyType = String(bodyType);
  if (maxPrice) filters.price = { lte: parseFloat(String(maxPrice)) };

  try {
    const cars = await prisma.car.findMany({
      where: filters,
    });

    let shortlists = new Set();
    if (userId) {
      const userList = await prisma.shortlist.findMany({ where: { userId: String(userId) } });
      shortlists = new Set(userList.map(s => s.carId));
    }

    const mappedCars = cars.map(car => ({
      ...car,
      isShortlisted: shortlists.has(car.id)
    }));

    res.json(mappedCars);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch cars' });
  }
});

// GET single car with reviews
app.get('/api/cars/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const car = await prisma.car.findUnique({
      where: { id },
      include: { reviews: true, images: true },
    });
    if (!car) return res.status(404).json({ error: 'Car not found' });
    res.json(car);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch car' });
  }
});

// POST wizard recommendations
app.post('/api/recommend', async (req, res) => {
  const { budget, priority, bodyType, userId } = req.body;
  
  try {
    const cars = await prisma.car.findMany({
      where: {
        price: budget ? { lte: parseFloat(budget) } : undefined,
        bodyType: bodyType !== 'Any' && bodyType ? bodyType : undefined,
      },
    });

    let shortlists = new Set();
    if (userId) {
      const userList = await prisma.shortlist.findMany({ where: { userId: String(userId) } });
      shortlists = new Set(userList.map(s => s.carId));
    }

    // Basic scoring algorithm
    const scoredCars = cars.map(car => {
      let score = 0;
      let reasons = [];

      // Budget score
      if (budget) {
         if (car.price <= budget * 0.8) {
             score += 30;
             reasons.push('Well within budget');
         } else if (car.price <= budget) {
             score += 15;
             reasons.push('Fits your budget');
         }
      }

      // Priority score
      if (priority === 'Fuel Efficiency' && car.mileage >= 30) {
        score += 40;
        reasons.push('Great fuel economy');
      } else if (priority === 'Safety' && car.safetyRating === 5) {
        score += 40;
        reasons.push('Top safety rating');
      } else if (priority === 'Performance' && car.price > 30000 && (car.bodyType === 'Coupe' || car.bodyType === 'Hatchback')) {
        score += 40;
        reasons.push('High performance specs');
      } else if (priority === 'Family/Space' && (car.bodyType === 'SUV' || car.bodyType === 'Minivan')) {
        score += 40;
        reasons.push('Spacious for family');
      }

      return { ...car, matchScore: score, matchReasons: reasons, isShortlisted: shortlists.has(car.id) };
    });

    // Sort by match score descending
    scoredCars.sort((a, b) => b.matchScore - a.matchScore);
    
    // Return all sorted matches
    res.json(scoredCars);
  } catch (error) {
    res.status(500).json({ error: 'Failed to generate recommendations' });
  }
});

// POST shortlist
app.post('/api/shortlist', async (req, res) => {
  const { carId, userId } = req.body;
  try {
    const existing = await prisma.shortlist.findFirst({
      where: { carId, userId }
    });
    if (existing) {
      return res.status(400).json({ error: 'Car already in shortlist' });
    }

    const item = await prisma.shortlist.create({
      data: { carId, userId }
    });
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add to shortlist' });
  }
});

// GET shortlist
app.get('/api/shortlist', async (req, res) => {
  const { userId } = req.query;
  try {
    const list = await prisma.shortlist.findMany({
      where: { userId: String(userId) },
      include: { car: true }
    });
    res.json(list);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch shortlist' });
  }
});

// Remove from shortlist
app.delete('/api/shortlist/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.shortlist.delete({ where: { id } });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to remove from shortlist' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
