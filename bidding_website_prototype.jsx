// FULL STACK STARTER (Frontend + Backend outline)
// ================= FRONTEND (React) =================
import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function BiddingSite() {
  const [user, setUser] = useState(null);
  const [items, setItems] = useState([]);
  const [bidAmount, setBidAmount] = useState(0);

  useEffect(() => {
    fetch("http://localhost:5000/items")
      .then((res) => res.json())
      .then(setItems);
  }, []);

  const placeBid = async (itemId) => {
    const res = await fetch("http://localhost:5000/bid", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemId, bidAmount, user })
    });
    const data = await res.json();
    setItems(data.items);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between">
        <h1 className="text-2xl font-bold">Auction Site</h1>
        <Input placeholder="Search..." />
      </div>

      <div className="grid grid-cols-2 gap-4">
        {items.map((item) => (
          <Card key={item.id}>
            <CardContent>
              <h2>{item.name}</h2>
              <p>Bid: ${item.currentBid}</p>
              <Input type="number" onChange={(e)=>setBidAmount(e.target.value)} />
              <Button onClick={()=>placeBid(item.id)}>Bid</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ================= BACKEND (Node.js Express) =================
// Save this as server.js

const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

let items = [
  { id: 1, name: "iPhone 15 Pro", currentBid: 100 },
  { id: 2, name: "PlayStation 5", currentBid: 150 }
];

app.get('/items', (req, res) => {
  res.json(items);
});

app.post('/bid', (req, res) => {
  const { itemId, bidAmount } = req.body;
  const item = items.find(i => i.id === itemId);

  if (bidAmount > item.currentBid) {
    item.currentBid = bidAmount;
  }

  res.json({ items });
});

app.listen(5000, () => console.log('Server running on port 5000'));

// ================= NEXT STEPS =================
// 1. Replace in-memory items with database (MongoDB)
// 2. Add authentication (JWT)
// 3. Add Stripe payments for bid credits
// 4. Deploy frontend (Vercel) and backend (Render)
