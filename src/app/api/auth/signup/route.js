
import bcrypt from "bcryptjs";
import clientPromise from "../../../../../lib/mongodb";

export async function POST(req) {
  try {
    const { name, email, password } = await req.json();
    const client = await clientPromise;
    const db = client.db("librarydb");

    // check if user already exists
    const existingUser = await db.collection("users").findOne({ email });
    if (existingUser) {
      return Response.json({ error: "User already exists" }, { status: 400 });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // insert new user
    await db.collection("users").insertOne({
      name,
      email,
      password: hashedPassword,
      createdAt: new Date(),
    });

    return Response.json({ message: "Signup successful!" });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Signup failed" }, { status: 500 });
  }
}
