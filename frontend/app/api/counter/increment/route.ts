export async function POST() {
  const res = await fetch(`${process.env.BACKEND_URL}/counter/increment`, {
    method: "POST",
    cache: "no-store",
  });
  return Response.json(await res.json());
}
