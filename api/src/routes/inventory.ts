import express from "express";
import { syncEC2 } from "../services/inventoryService";

const router = express.Router();

router.post("/sync", async (req, res) => {
  const { cloudAccountId } = req.body;

  const count = await syncEC2(cloudAccountId);

  res.json({ synced: count });
});

export default router;