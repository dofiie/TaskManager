import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import User from "./models/User.js";
import Task from "./models/Task.js";

dotenv.config();

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/task_manager");
    console.log("✅ Connected to MongoDB");

    // Clear existing data
    await User.deleteMany({});
    await Task.deleteMany({});
    console.log("🗑️  Cleared existing users and tasks");

    // Create sample users
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash("password123", salt);

    const adminUser = await User.create({
      name: "Admin User",
      email: "admin@admin.com",
      password: hashedPassword,
      role: "admin",
    });

    const sampleUsers = await User.insertMany([
      {
        name: "John Doe",
        email: "john@example.com",
        password: hashedPassword,
        role: "user",
      },
      {
        name: "Jane Smith",
        email: "jane@example.com",
        password: hashedPassword,
        role: "user",
      },
      {
        name: "Bob Johnson",
        email: "bob@example.com",
        password: hashedPassword,
        role: "user",
      },
      {
        name: "Alice Brown",
        email: "alice@example.com",
        password: hashedPassword,
        role: "user",
      },
    ]);

    console.log("✅ Created users:");
    console.log(`   - ${adminUser.name} (${adminUser.email}) - Admin`);
    sampleUsers.forEach((user) => {
      console.log(`   - ${user.name} (${user.email}) - User`);
    });

    // Create sample tasks
    const allUsers = [adminUser, ...sampleUsers];

    const sampleTasks = await Task.insertMany([
      {
        title: "Complete project documentation",
        description: "Write comprehensive documentation for the Task Manager API",
        status: "In Progress",
        priority: "High",
        dueDate: new Date("2026-03-15"),
        user: allUsers[1]._id,
      },
      {
        title: "Fix login bug",
        description: "Users cannot login with special characters in password",
        status: "Pending",
        priority: "High",
        dueDate: new Date("2026-02-20"),
        user: allUsers[2]._id,
      },
      {
        title: "Update user profile page",
        description: "Add avatar upload and bio field to user profile",
        status: "Pending",
        priority: "Medium",
        dueDate: new Date("2026-03-01"),
        user: allUsers[1]._id,
      },
      {
        title: "Optimize database queries",
        description: "Improve performance of task retrieval queries",
        status: "Completed",
        priority: "Medium",
        dueDate: new Date("2026-02-10"),
        user: allUsers[3]._id,
      },
      {
        title: "Set up CI/CD pipeline",
        description: "Configure GitHub Actions for automated testing and deployment",
        status: "In Progress",
        priority: "High",
        dueDate: new Date("2026-02-28"),
        user: allUsers[4]._id,
      },
      {
        title: "Create user authentication tests",
        description: "Write unit tests for all authentication endpoints",
        status: "Pending",
        priority: "Medium",
        dueDate: new Date("2026-03-10"),
        user: allUsers[2]._id,
      },
      {
        title: "Design API rate limiting",
        description: "Implement rate limiting to prevent abuse",
        status: "Pending",
        priority: "Low",
        dueDate: new Date("2026-03-20"),
        user: allUsers[1]._id,
      },
      {
        title: "Update dependencies",
        description: "Update all npm packages to latest versions",
        status: "Completed",
        priority: "Low",
        dueDate: new Date("2026-02-05"),
        user: allUsers[3]._id,
      },
      {
        title: "Create user dashboard",
        description: "Design and implement user dashboard with stats",
        status: "In Progress",
        priority: "High",
        dueDate: new Date("2026-03-05"),
        user: allUsers[4]._id,
      },
      {
        title: "Add email notifications",
        description: "Send email notifications for task updates",
        status: "Pending",
        priority: "Medium",
        dueDate: new Date("2026-03-15"),
        user: allUsers[2]._id,
      },
    ]);

    console.log(`\n✅ Created ${sampleTasks.length} sample tasks:`);
    sampleTasks.forEach((task, index) => {
      const user = allUsers.find((u) => u._id.toString() === task.user.toString());
      console.log(`   ${index + 1}. ${task.title} (${task.status}) - ${user?.name}`);
    });

    console.log("\n📊 Database seeding completed successfully!");
    console.log("\n📝 Sample Credentials:");
    console.log("   Admin:");
    console.log("   Email: admin@admin.com");
    console.log("   Password: password123");
    console.log("\n   Sample Users:");
    sampleUsers.forEach((user) => {
      console.log(`   Email: ${user.email}`);
    });
    console.log("   Password: password123 (for all users)");

    await mongoose.connection.close();
    console.log("\n✅ Database connection closed");
  } catch (error) {
    console.error("❌ Error seeding database:", error.message);
    process.exit(1);
  }
};

seedDatabase();
