const dns = require("dns");
if (!process.env.VERCEL) {
  const dnsServers = ["8.8.8.8", "8.8.4.4"];
  dns.setServers(dnsServers);
  if (dns.promises && typeof dns.promises.setServers === "function") {
    dns.promises.setServers(dnsServers);
  }
}

const mongoose = require("mongoose");
let cached = global._mongooseCache;

if (!cached) {
  cached = global._mongooseCache = { conn: null, promise: null };
}

async function connectDB() {
  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is not defined in environment variables");
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(process.env.MONGO_URI)
.then((m) => {
  console.log("MongoDB connected successfully");
  console.log("Connected Database:", m.connection.name);
  return m;
})
      .catch((err) => {
        cached.promise = null;
        throw err;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

module.exports = connectDB;
