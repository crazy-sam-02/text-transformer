import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import router from "./route.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());
const PORT = process.env.PORT || 8000;
app.use("/api/v1", router);


app.listen(PORT, () => {
  console.log(`THE SERVER IS RUNNING AT http://localhost:${PORT}`);
});
