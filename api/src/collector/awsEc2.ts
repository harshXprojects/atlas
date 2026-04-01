export async function fetchEC2Instances() {
  console.log("MOCK COLLECTOR RUNNING ✅");

  return [
    {
      instanceId: "i-demo-1",
      type: "ec2",
      name: "atlas-demo-api",
      region: "us-east-1",
      tags: [{ Key: "env", Value: "dev" }]
    },
    {
      instanceId: "i-demo-2",
      type: "ec2",
      name: "atlas-demo-worker",
      region: "us-east-1",
      tags: [{ Key: "env", Value: "prod" }]
    }
  ];
}