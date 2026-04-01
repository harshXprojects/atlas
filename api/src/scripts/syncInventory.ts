import { syncEC2 } from "../services/inventoryService";

const CLOUD_ID = "df4f6fa5-febb-4219-b3d0-7c084c272ebe";

async function main() {
  const count = await syncEC2(CLOUD_ID);

  console.log("✅ Synced resources:", count);
}

main()
  .catch(console.error)
  .finally(() => process.exit(0));