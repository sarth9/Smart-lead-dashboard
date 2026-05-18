import mongoose from "mongoose";
import { env } from "../config/env";
import { USER_ROLES } from "../constants/roles";
import {
  LEAD_SOURCES,
  LEAD_STATUSES,
  Lead
} from "../models/lead.model";
import { User } from "../models/user.model";

const seedDatabase = async (): Promise<void> => {
  try {
    await mongoose.connect(env.mongoUri);

    console.log("MongoDB connected for seeding");

    await Lead.deleteMany({});
    await User.deleteMany({});

    console.log("Existing users and leads deleted");

    const admin = await User.create({
      name: "Sarth Admin",
      email: "admin@example.com",
      password: "password123",
      role: USER_ROLES.ADMIN
    });

    const salesUser = await User.create({
      name: "Sales User",
      email: "sales@example.com",
      password: "password123",
      role: USER_ROLES.SALES_USER
    });

    await Lead.insertMany([
      {
        name: "Rahul Sharma",
        email: "rahul.sharma@example.com",
        status: LEAD_STATUSES.QUALIFIED,
        source: LEAD_SOURCES.INSTAGRAM,
        createdBy: admin._id
      },
      {
        name: "Priya Verma",
        email: "priya.verma@example.com",
        status: LEAD_STATUSES.NEW,
        source: LEAD_SOURCES.WEBSITE,
        createdBy: admin._id
      },
      {
        name: "Aman Gupta",
        email: "aman.gupta@example.com",
        status: LEAD_STATUSES.CONTACTED,
        source: LEAD_SOURCES.REFERRAL,
        createdBy: admin._id
      },
      {
        name: "Neha Singh",
        email: "neha.singh@example.com",
        status: LEAD_STATUSES.LOST,
        source: LEAD_SOURCES.INSTAGRAM,
        createdBy: admin._id
      },
      {
        name: "Rohan Mehta",
        email: "rohan.mehta@example.com",
        status: LEAD_STATUSES.NEW,
        source: LEAD_SOURCES.WEBSITE,
        createdBy: salesUser._id
      },
      {
        name: "Kavya Nair",
        email: "kavya.nair@example.com",
        status: LEAD_STATUSES.CONTACTED,
        source: LEAD_SOURCES.INSTAGRAM,
        createdBy: salesUser._id
      },
      {
        name: "Arjun Kapoor",
        email: "arjun.kapoor@example.com",
        status: LEAD_STATUSES.QUALIFIED,
        source: LEAD_SOURCES.REFERRAL,
        createdBy: salesUser._id
      },
      {
        name: "Sneha Iyer",
        email: "sneha.iyer@example.com",
        status: LEAD_STATUSES.NEW,
        source: LEAD_SOURCES.WEBSITE,
        createdBy: salesUser._id
      },
      {
        name: "Vikram Rao",
        email: "vikram.rao@example.com",
        status: LEAD_STATUSES.CONTACTED,
        source: LEAD_SOURCES.REFERRAL,
        createdBy: admin._id
      },
      {
        name: "Ananya Das",
        email: "ananya.das@example.com",
        status: LEAD_STATUSES.QUALIFIED,
        source: LEAD_SOURCES.INSTAGRAM,
        createdBy: admin._id
      },
      {
        name: "Kabir Malhotra",
        email: "kabir.malhotra@example.com",
        status: LEAD_STATUSES.LOST,
        source: LEAD_SOURCES.WEBSITE,
        createdBy: salesUser._id
      },
      {
        name: "Meera Joshi",
        email: "meera.joshi@example.com",
        status: LEAD_STATUSES.NEW,
        source: LEAD_SOURCES.REFERRAL,
        createdBy: salesUser._id
      }
    ]);

    console.log("Seed data inserted successfully");
    console.log("");
    console.log("Demo Credentials:");
    console.log("Admin: admin@example.com / password123");
    console.log("Sales: sales@example.com / password123");

    await mongoose.disconnect();

    console.log("MongoDB disconnected");
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error);
    await mongoose.disconnect();
    process.exit(1);
  }
};

void seedDatabase();