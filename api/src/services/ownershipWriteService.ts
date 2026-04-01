import { db } from "../lib/db";

export async function assignOwnership(
  resourceId: string,
  businessOwner?: string,
  techOwner?: string
) {
  const ownership = await db.ownership.upsert({
    where: { resourceId },
    update: {
      businessOwner,
      techOwner
    },
    create: {
      resourceId,
      businessOwner,
      techOwner
    }
  });

  // ⭐ auto-resolve orphan finding
  await db.finding.deleteMany({
    where: {
      resourceId,
      type: "ownership",
      message: "Resource has no owner"
    }
  });

  return ownership;
}