import express from "express";
import { assignOwnership } from "../services/ownershipWriteService";

console.log("OWNERSHIP ROUTE LOADED ✅");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    console.log("POST /ownership HIT ✅"); // debug

    const { resourceId, businessOwner, techOwner } = req.body;

    if (!resourceId) {
      return res.status(400).json({ error: "resourceId required" });
    }

    const result = await assignOwnership(
      resourceId,
      businessOwner,
      techOwner
    );

    res.json(result);
  } catch (e) {
  console.error("OWNERSHIP ERROR 👉", e);
  res.status(500).json({ error: String(e) });
}
});

export default router;