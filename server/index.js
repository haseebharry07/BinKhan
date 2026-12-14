import 'dotenv/config';
import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());

// Edit this list to show your own furniture
const furniture = [
  { id: 1, name: 'Three-seat sofa', detail: 'Solid wood frame, fabric cover', price: 'Rs 85,000', image: '/images/sofa.svg' },
  { id: 2, name: 'King size bed', detail: 'Sheesham wood with tall headboard', price: 'Rs 120,000', image: '/images/bed.svg' },
  { id: 3, name: 'Dining table set', detail: 'Table with six chairs', price: 'Rs 95,000', image: '/images/table.svg' },
  { id: 4, name: 'Arm chair', detail: 'Cushioned seat and back', price: 'Rs 28,000', image: '/images/chair.svg' },
  { id: 5, name: 'Wardrobe', detail: 'Three doors with inside shelves', price: 'Rs 70,000', image: '/images/wardrobe.svg' },
  { id: 6, name: 'Coffee table', detail: 'Low table with lower shelf', price: 'Rs 18,000', image: '/images/coffee.svg' },
];

app.get('/api/furniture', (req, res) => res.json(furniture));

app.get('/api/contact', (req, res) =>
  res.json({
    phone: process.env.SHOP_PHONE,
    whatsapp: process.env.SHOP_WHATSAPP,
    address: process.env.SHOP_ADDRESS,
    hours: process.env.SHOP_HOURS,
  })
);

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`BinKhan API on http://localhost:${port}`));
