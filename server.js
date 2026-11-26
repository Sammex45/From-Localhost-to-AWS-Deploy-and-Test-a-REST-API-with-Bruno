
const express = require("express");

const app = express();

app.use(express.json());

const apartments = [
  {
    id: 1,
    name: "Royal Hostel",
    location: "Warri",
    price: 150000
  },
  {
    id: 2,
    name: "Student Lodge",
    location: "Effurun",
    price: 120000
  }
];

// Home route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to the Uninest API"
  });
});

// Get all apartments
app.get("/api/apartments", (req, res) => {
  res.json({
    success: true,
    apartments
  });
});

// Get one apartment
app.get("/api/apartments/:id", (req, res) => {
  const apartment = apartments.find(
    item => item.id === Number(req.params.id)
  );

  if (!apartment) {
    return res.status(404).json({
      success: false,
      message: "Apartment not found"
    });
  }

  res.json({
    success: true,
    apartment
  });
});

// Add a new apartment
app.post("/api/apartments", (req, res) => {
  const { name, location, price } = req.body;

  if (!name || !location || !price) {
    return res.status(400).json({
      success: false,
      message: "Name, location and price are required"
    });
  }

  const newApartment = {
    id: apartments.length + 1,
    name,
    location,
    price
  };

  apartments.push(newApartment);

  res.status(201).json({
    success: true,
    apartment: newApartment
  });
});

// Start the server
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`API running on port ${PORT}`);
});
