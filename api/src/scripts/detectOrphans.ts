import { detectOrphans } from "../services/ownershipService";

async function main() {
  const count = await detectOrphans();
  console.log("✅ Orphan findings created:", count);
}

main().finally(() => process.exit(0));