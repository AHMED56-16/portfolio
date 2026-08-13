// Populates the database with the initial portfolio content.
// Run once with: npm run seed
// Safe to re-run — it clears and re-inserts both collections.

import dns from "node:dns";
import mongoose from "mongoose";
import dotenv from "dotenv";
import Project from "./models/Project.js";
import Achievement from "./models/Achievement.js";

dns.setServers(["8.8.8.8", "1.1.1.1"]);
dotenv.config();

const projects = [
  {
    partNumber: "REV-2026-01",
    title: "STM32 USB HID Sim Racing Controller",
    category: "Personal Hardware Project",
    year: "2026",
    summary:
      "A fully functional USB HID racing controller built around an STM32F103C8T6 (Blue Pill), recognized natively by Windows as a joystick.",
    highlights: [
      "Implemented steering input via potentiometer (X-axis) and pedal controls via tactile button presses mapped as HID inputs",
      "Flashed and debugged firmware using STM32CubeIDE and ST-Link; resolved ST-Link firmware compatibility issues during setup",
      "Successfully enumerated the device as a standard USB HID joystick, recognized across Windows game controller utilities",
      "Debugged ADC readings and GPIO pin conflicts to stabilize steering and pedal response",
    ],
    stack: ["STM32F103C8T6", "STM32CubeIDE", "USB HID", "C/C++", "ST-Link"],
    order: 1,
  },

  {
    partNumber: "REV-2026-02",
    title: "Robo Soccer — Electro Vision '26",
    category: "Robotics Competition · IEEE PES NEDUET",
    year: "2026",
    summary:
      "An Arduino-based robot built and programmed to compete in Robo Soccer at Electro Vision '26, IEEE PES NEDUET's flagship robotics event.",
    highlights: [
      "Also competed at IBA Pro Battle '26, gaining inter-university competitive exposure",
      "Handled hardware wiring, motor control logic, and real-time decision programming",
    ],
    stack: ["Arduino", "Motor Control", "C/C++"],
    order: 2,
  },

  {
    partNumber: "REV-2026-03",
    title: "Hack Fusion — Module Lead",
    category: "IEEE PES NEDUET Event · Electro Vision '26",
    year: "2026",
    summary:
      "Served as Module Lead for Hack Fusion, a hackathon-style event under Electro Vision '26, overseeing planning and execution for the event domain.",
    highlights: [
      "Managed module planning, coordination, and execution responsibilities for the event",
      "Demonstrated leadership, organizational skills, and the ability to work under pressure",
    ],
    stack: ["Event Planning", "Team Coordination"],
    order: 3,
  },

  {
    partNumber: "REV-2024-01",
    title: "Full-Stack Exploration (MERN)",
    category: "Self-Initiated Learning",
    year: "2024",
    summary:
      "A hands-on side exploration into MongoDB, Express, React, and Node to understand how hardware projects can be paired with a software layer.",
    highlights: [
      "Built basic frontend components using HTML, CSS, and JavaScript",
      "Gained introductory exposure to connecting a database, API, and frontend end-to-end",
    ],
    stack: ["MongoDB", "Express", "React", "Node.js"],
    order: 4,
  },
];

const achievements = [
  {
    title: "Erasmus+ CATCH_VR Summer School 2026",
    organization:
      "Ghulam Ishaq Khan Institute of Engineering Sciences and Technology (GIKI)",
    period: "Aug 3 – Aug 11, 2026",
    details: [
      "Selected as a participant in the Erasmus+ CATCH_VR Summer School 2026 at GIKI, focused on Augmented Reality (AR), Virtual Reality (VR), Internet of Things (IoT), and Digital Twin technologies",
      "Developed AquaTwin — Real-Time Water Intelligence with Team Data Drifters, an IoT-enabled Digital Twin designed to monitor groundwater conditions and support UN SDG 6: Clean Water & Sanitation",
      "Developed and integrated a low-cost ESP32-S3 sensor node using an HC-SR04 ultrasonic sensor for water-level/depth monitoring and a TDS sensor for water-quality monitoring",
      "Implemented real-time sensor telemetry, packaged measurements into JSON, and streamed the data through HiveMQ Cloud for integration with the Unity-based Digital Twin",
      "Our team won the Best Project Award, securing 1st place among 33 teams in the cohort",
      "Selected among the Top 12 students out of 200+ participants by the instructors",
    ],
    order: 1,
  },

  {
    title: "FFC Industry Readiness Bootcamp 2026",
    organization:
      "Fauji Fertilizer Company (FFC), in collaboration with NED University",
    period: "Jun – Jul 2026",
    details: [
      "Selected participant in a 5-day intensive bootcamp covering Professional Confidence, Communication & Presentation Skills, Engineering Thinking & Problem Solving, and Interview Preparation",
      "Attended an industrial visit to the FFC Port Qasim manufacturing facility; interacted with GM M&O and COO FPCL",
      "Networked with high-potential engineering students from leading universities",
    ],
    order: 2,
  },

  {
    title: "IEEE PES NEDUET — IT Domain Member",
    organization:
      "IEEE Power & Energy Society, NED University Student Branch",
    period: "Tenure 2025 – 2026",
    details: [
      "Active member of the IT Domain, contributing to the technical/organizational side of chapter events",
      "Served as Module Lead for Hack Fusion, a hackathon-style event held under Electro Vision '26, overseeing planning and execution for the module",
    ],
    order: 3,
  },

  {
    title: "5-Day RC Plane & UAV Development Workshop",
    organization:
      "TEAM NST, NED UET — in collaboration with NCAI Smart City Lab",
    period: "2026",
    details: [
      "Joined with no prior RC-plane background and worked through core aerodynamics and electronics integration over five days as part of Team NST BTR",
      "Co-designed Project OGEE, a tailless ogee-delta RC sport jet inspired by Concorde, and helped prepare its Critical Design Review",
      "Contributed to structural choices (balsa wood reinforced with carbon-fibre spars), a reflexed airfoil for tailless stability, and EDF-based propulsion with CG-balanced electronics integration",
      "Finished among the Top 5 teams in the final competition",
    ],
    order: 4,
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("Connected. Seeding data...");

    // Clear existing data
    await Project.deleteMany({});
    await Achievement.deleteMany({});

    // Insert updated data
    await Project.insertMany(projects);
    await Achievement.insertMany(achievements);

    console.log(
      `Inserted ${projects.length} projects and ${achievements.length} achievements.`
    );

    await mongoose.disconnect();

    console.log("Database seeding completed successfully.");
    process.exit(0);
  } catch (err) {
    console.error("Seeding failed:", err);
    await mongoose.disconnect();
    process.exit(1);
  }
}

seed();