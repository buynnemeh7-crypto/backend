import express, { response } from "express";
import { ANIMALS } from "./animal.js";
const app = express();
const PORT = 4000;

app.get("/dogs", (resquest, response) => {
  const dogs = ANIMALS.filter((animal) => {
    return animal.type === "dog";
  });
  response.json(dogs);
});
app.get("/cats", (resquest, response) => {
  const cats = ANIMALS.filter((animal) => {
    return animal.type === "cat";
  });
  response.json(cats);
});
app.get("/rabbits", (resquest, response) => {
  const rabbits = ANIMALS.filter((animal) => {
    return animal.type === "rabbit";
  });
  response.json(rabbits);
});
app.get("/birds", (resquest, response) => {
  const birds = ANIMALS.filter((animal) => {
    return animal.type === "bird";
  });
  response.json(birds);
});
app.get("/count", (resquest, response) => {
  const count = ANIMALS.filter((animal) => {
    return animal.count;
  });
  response.json({ count: ANIMALS.length });
});
app.get("/random", (resquest, response) => {
  const random = ANIMALS.filter((animal) => {
    return animal.random;
  });
  response.json({ random: Math.floor(Math.random() * ANIMALS.length) });
});
app.get("/names", (resquest, response) => {
  const names = ANIMALS.map((animal) => {
    return animal.name;
  });
  response.json(names);
});
app.get("/", (req, res) => {
  res.send("🐾 Амьтдын server ажиллаж байна!");
});

app.listen(PORT, (error) => {
  if (error) throw error;
  console.log(`🐾 Server: http://localhost:${PORT}`);
});
