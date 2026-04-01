import { db } from "../lib/db";

export async function detectOrphans() {
  const resources = await db.resource.findMany({
    include: { ownership: true }
  });

  let count = 0;

  for (const r of resources) {
    const isOrphan = !r.ownership;
    if (!isOrphan) continue;

    const existing = await db.finding.findFirst({
      where: {
        resourceId: r.id,
        type: "ownership",
        message: "Resource has no owner"
      }
    });

    if (existing) continue;

    await db.finding.create({
      data: {
        resourceId: r.id,
        type: "ownership",
        severity: "medium",
        message: "Resource has no owner"
      }
    });

    count++;
  }

  return count;
}