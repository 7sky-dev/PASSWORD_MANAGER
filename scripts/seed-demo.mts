import mongoose from "mongoose";
import CryptoJS from "crypto-js";
import { passwordStrength } from "../src/lib/password.ts";

const email = process.argv[2];
const { MONGODB_URI, ENCRYPTION_KEY } = process.env;

if (!email || !MONGODB_URI || !ENCRYPTION_KEY) {
  console.error("Usage: npm run seed:demo -- <account email>  (needs MONGODB_URI and ENCRYPTION_KEY in .env)");
  process.exit(1);
}

const entries = [
  { title: "Gmail", username: "alex.morgan@gmail.com", password: "Tr0pical-Sunset#2026", url: "https://mail.google.com", category: "personal" },
  { title: "Netflix", username: "alex.morgan@gmail.com", password: "movie123", url: "https://netflix.com", category: "personal" },
  { title: "Instagram", username: "@alexmorgan", password: "Insta!Gram2024", url: "https://instagram.com", category: "personal" },
  { title: "Company Slack", username: "alex@acme.io", password: "S1ack#Acme-Team!", url: "https://acme.slack.com", category: "work" },
  { title: "GitHub", username: "alexmorgan-dev", password: "gh_Kq9!vX2#mLp7$Rz", url: "https://github.com", category: "work" },
  { title: "Jira", username: "alex@acme.io", password: "sprint2026", url: "https://acme.atlassian.net", category: "work" },
  { title: "Chase Bank", username: "amorgan88", password: "B4nk$ecure!Vault", url: "https://chase.com", category: "finance" },
  { title: "PayPal", username: "alex.morgan@gmail.com", password: "pay1", url: "https://paypal.com", category: "finance" },
  { title: "Home Wi-Fi", username: "", password: "Coffee&Croissants42", url: "", category: "device" },
  { title: "iPhone passcode", username: "", password: "482915", url: "", category: "device" },
];

await mongoose.connect(MONGODB_URI);
const db = mongoose.connection.db!;

const user = await db.collection("users").findOne({ email });
if (!user) {
  console.error(`No account found for ${email}`);
  process.exit(1);
}

const now = Date.now();
await db.collection("passwords").insertMany(
  entries.map((e, i) => {
    const date = new Date(now - i * 9 * 864e5);
    return {
      ...e,
      userId: user._id,
      password: CryptoJS.AES.encrypt(e.password, ENCRYPTION_KEY).toString(),
      strength: passwordStrength(e.password),
      createdAt: date,
      updatedAt: date,
      __v: 0,
    };
  })
);

console.log(`Added ${entries.length} demo passwords to ${email}`);
await mongoose.disconnect();
