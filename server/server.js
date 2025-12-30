import app from "./app.js";
import dotenv from "dotenv";
import { dbConfig } from "./config/dbConfig.js";
dotenv.config();
app.listen(process.env.PORT, async () => {
  console.log("Server connecting on port ", process.env.PORT);
  await dbConfig();
});
