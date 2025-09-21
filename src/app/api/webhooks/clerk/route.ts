import { Webhook } from "svix";
import { headers } from "next/headers";
import { WebhookEvent } from "@clerk/nextjs/server";

export async function POST(req: Request) {
  const payload = await req.json();
  const evt = payload as WebhookEvent;

  if (evt.type === "user.created") {
    // Example: assign custom fields
    const res = await fetch(`https://api.clerk.dev/v1/users/${evt.data.id}`, {
      method: "PATCH",
      headers: {
        "Authorization": `Bearer ${process.env.CLERK_SECRET_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        public_metadata: { role: "student", isSubscribed: false, isIndividual: true },
      }),
    });

    console.log("User updated:", await res.json());
  }

  return new Response("ok", { status: 200 });
}
