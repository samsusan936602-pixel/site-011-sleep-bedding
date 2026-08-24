export async function POST(request: Request) {
  const { name, email, password } = await request.json();
  if (!name || !email || !password) {
    return Response.json({ error: "Name, email, and password required" }, { status: 400 });
  }
  return Response.json({ name, email });
}