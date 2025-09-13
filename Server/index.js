import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRouter from "./routes/authRoutes.js";
import connectDb from "./config/db.js";
import cartRouter from "./routes/cartRoutes.js";
import dotenv from 'dotenv';
dotenv.config();
const app = express()
const port = 3000

connectDb()

app.use(express.json())
app.use(cors({
    origin: "http://localhost:5173", // your frontend URL
    credentials: true
    // origin: [process.env.ORIGIN?.trim(), 'http://localhost:5173'],
    // credentials: true
}))
app.use(cookieParser())

app.use("/api/auth", authRouter)
app.use("/api/cart", cartRouter)


app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.listen(port, () => {
    console.log(`Server listening on port ${port}`)
})