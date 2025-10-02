
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import clientPromise from "../../../../../lib/mongodb";

const JWT_SECRET = "supersecretkey"; // 🔑 isse .env.local me rakho

export async function POST(req) {
  try {
    const { email, password } = await req.json();
    const client = await clientPromise;
    const db = client.db("librarydb");

    const user = await db.collection("users").findOne({ email });
    if (!user) {
      return Response.json({ error: "Invalid email or password" }, { status: 400 });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return Response.json({ error: "Invalid email or password" }, { status: 400 });
    }

    // generate JWT token
    const token = jwt.sign({ userId: user._id, email: user.email }, JWT_SECRET, {
      expiresIn: "1h",
    });

    return Response.json({ message: "Login successful!", token });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Login failed" }, { status: 500 });
  }
}
