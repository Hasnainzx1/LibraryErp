import clientPromise from "../../../../lib/mongodb";
import { ObjectId } from "mongodb"; 

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("librarydb");

  
    const books = await db.collection("allbooks").find({}).toArray();

    return Response.json(books);
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Failed to fetch books" }, { status: 500 });
  }
}
// POST - add a new book
export async function POST(req) {
  try {
    const client = await clientPromise;
    const db = client.db("librarydb");
    const data = await req.json();

    // Agar array bheja gaya hai
    if (Array.isArray(data)) {
      const validBooks = data.filter(b => b.title && b.author);
      if (validBooks.length === 0) {
        return Response.json({ error: "At least one valid book required" }, { status: 400 });
      }
      await db.collection("allbooks").insertMany(validBooks);
      return Response.json({ message: "Books inserted successfully!", count: validBooks.length });
    }

    // Agar single object bheja gaya hai
    if (!data.title || !data.author) {
      return Response.json({ error: "Title and Author are required" }, { status: 400 });
    }

    await db.collection("allbooks").insertOne(data);
    return Response.json({ message: "Book inserted successfully!" });

  } catch (error) {
    console.error(error);
    return Response.json({ error: "Failed to insert book" }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    const client = await clientPromise;
    const db = client.db("librarydb");
    const { id } = await req.json();

    console.log("Deleting book with id:", id); // Debug log

    if (!id) {
      return Response.json({ error: "Book ID is required" }, { status: 400 });
    }

    const result = await db
      .collection("allbooks")
      .deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return Response.json({ error: "Book not found" }, { status: 404 });
    }

    return Response.json({ message: "Book deleted successfully!" });
  } catch (error) {
    console.error("DELETE API Error:", error);
    return Response.json({ error: "Failed to delete book" }, { status: 500 });
  }
}
