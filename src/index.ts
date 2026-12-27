import express from "express"
import morgan from "morgan"
import helmet from "helmet"
import { router } from "./routes/routes.js"

const app = express()

app.use(express.json())
app.use(morgan("dev"))
app.use(helmet())

app.get("/health", (req, res) => {
    res.status(200).json("HealthCheck OK")
})

app.use("/api", router)


export default app