import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./config/db.js";
import { startReminderCron } from "./services/reminderService.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

await connectDB();
startReminderCron();

app.listen(PORT, () => {
  console.log(`API running on port ${PORT}`);
});
