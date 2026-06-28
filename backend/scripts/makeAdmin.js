import "dotenv/config";
import { connectDB } from "../config/db.js";
import userModel from "../models/userModel.js";

// Usage: node scripts/makeAdmin.js <email>
const email = process.argv[2];

const run = async () => {
  if (!email) {
    console.error("Usage: npm run make-admin -- <email>");
    process.exit(1);
  }
  await connectDB();
  const user = await userModel.findOneAndUpdate(
    { email },
    { role: "admin" },
    { new: true }
  );
  if (!user) {
    console.error(`❌ No user found with email: ${email}`);
    process.exit(1);
  }
  console.log(`✅ ${user.email} is now an admin.`);
  process.exit(0);
};

run().catch((err) => {
  console.error("❌ Failed:", err);
  process.exit(1);
});
