const express = require("express")
const authRouter = require("./routes/auth.routes")
const interviewRouter = require("./routes/interview.routes")
const cookieParser = require("cookie-parser")
const cors = require("cors")

const app = express()
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean)

app.set("trust proxy", 1)
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true)
        }

        return callback(new Error("Not allowed by CORS"))
    },
    credentials: true
}))

app.get("/", (req, res) => {
    res.status(200).json({ message: "CareerLens API is running" })
})

app.get("/health", (req, res) => {
    res.status(200).json({ status: "ok" })
})

app.use("/api/auth", authRouter)
app.use("/api/interview", interviewRouter)

module.exports = app
