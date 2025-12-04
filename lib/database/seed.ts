import { config } from "dotenv";
import { authService } from "../../server/utils/services/auth.service";

// Load environment variables from .env file
config();

async function seed() {
  try {
    await authService.register({
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
      name: process.env.ADMIN_NAME
    });

    console.log("✅ Database seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

seed();
