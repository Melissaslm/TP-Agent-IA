export async function GET() {
  const res = await fetch(`${process.env.BACKEND_URL}/counter`, {
    cache: "no-store",
  });
  return Response.json(await res.json());
}