import { db } from "../lib/db";
import { randomUUID } from "crypto";

async function main() {
  const account = await db.cloudAccount.create({
    data: {
      id: randomUUID(),
      name: "AWS Dev",
      provider: "aws"
    }
  });

  console.log("✅ Created CloudAccount:", account);
}

main()
  .catch(console.error)
  .finally(() => process.exit(0));