import clientPromise from "../../../../lib/mongodb";

// GET all books count
export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("librarydb");

    const booksCount = await db.collection("allbooks").countDocuments();

    return Response.json({
      message: "Connected!",
      totalBooks: booksCount,
    });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Connection failed" }, { status: 500 });
  }
}

// POST - add a new book
export async function POST(req) {
  try {
    const client = await clientPromise;
    const db = client.db("librarydb");

    // get body data
    const body = await req.json();
    const { title, author, isbn, publishedYear } = body;

    if (!title || !author) {
      return Response.json(
        { error: "Title and Author are required" },
        { status: 400 }
      );
    }

    const newBook = {
      title,
      author,
      isbn: isbn || "",
      publishedYear: publishedYear ? Number(publishedYear) : null,
      createdAt: new Date(),
    };

    const result = await db.collection("allbooks").insertOne(newBook);

    return Response.json({
      message: "Book added successfully",
      bookId: result.insertedId,
    });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Failed to add book" }, { status: 500 });
  }
}
