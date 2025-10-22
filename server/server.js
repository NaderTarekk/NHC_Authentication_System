import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import 'dotenv/config';
import connectDB from "./config/db.js";
import userRouter from "./routes/userRoutes.js";
import authRouter from "./routes/authRoutes.js";

const app = express();
app.use(express.json());
app.use(cookieParser());

const port = process.env.PORT || 4000;
connectDB();

const allowOrigins = ['http://localhost:5173']

app.use(cors({ origin: allowOrigins, credentials: true }));

app.get('/', (req, res) => res.send("API Working"));
app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);

app.listen(port, () => console.log(`Server started on PORT: ${port}`));