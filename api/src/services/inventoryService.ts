import { db } from "../lib/db";
import { fetchEC2Instances } from "../collector/awsEc2";
import { randomUUID } from "crypto";

export async function syncEC2(cloudAccountId: string) {
  const raw = await fetchEC2Instances();

  console.log("RAW DATA 👉", raw); // debug

  const instances = raw ?? [];

  for (const inst of instances) {
    const id = inst.instanceId ?? randomUUID();

    await db.resource.upsert({
      where: { id },
      update: {
        name: inst.name ?? id,
        region: inst.region,
        tags: inst.tags as any
      },
      create: {
        id,
        cloudId: cloudAccountId,
        type: "ec2",
        name: inst.name ?? id,
        region: inst.region,
        tags: inst.tags as any
      }
    });
  }

  return instances.length;
}