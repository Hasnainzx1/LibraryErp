import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI; // ✅ Always use same key name
let client;
let clientPromise;

if (!uri) {
  throw new Error("❌ Please add your MONGODB_URI to .env.local");
}

if (process.env.NODE_ENV === "development") {
  // Reuse global client in dev to avoid hot-reload issues
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      tls: true,
    });
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  // New client in production
  client = new MongoClient(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    tls: true,
  });
  clientPromise = client.connect();
}

export default clientPromise;
