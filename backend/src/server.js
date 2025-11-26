const { app } = require("./app.js");
const { env } = require("./config");
const prisma = require("./utils/prisma.js");

const PORT = env.PORT;

async function startServer() {
  try {
    // Test the database connection
    await prisma.$connect();
    console.log("Connected to the database successfully.");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to connect to the database:", error);
    console.error(error);
    process.exit(1); // Exit the process with failure
  }
}

// Graceful shutdown (optional but recommended)
process.on("SIGINT", async () => {
  await prisma.$disconnect();
  console.log("Prisma disconnected");
  process.exit(0);
});

startServer();
