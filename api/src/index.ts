import express from "express";
import inventoryRoutes from "./routes/inventory";
import ownershipRoutes from "./routes/ownership";

const app = express();

app.use(express.json());

app.use("/inventory", inventoryRoutes);
app.use("/ownership", ownershipRoutes);

app.get("/", (_, res) => {
  res.send("ATLAS API running 🚀");
});

const PORT = 4000;

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});