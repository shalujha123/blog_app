import express from "express";
import dotenv from "dotenv";
import connectDb from "./db/connectDb.js";
import blogRoutes from "./routes/blogRoutes.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
connectDb();

app.use("/api", blogRoutes);

app.listen(PORT, () => {
  console.log(`Server is live at port: ${PORT}`);
});
