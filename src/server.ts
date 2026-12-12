import express from "express"
import dontenv from "dotenv"
import type{Request, Response} from "express"
import authRouter from "./routes/auth.routes.js"
import cors from "cors"
import cookieParser from "cookie-parser"

dontenv.config()
const app = express()

app.use(cors({
    origin : process.env.FRONTEND,
    credentials : true
}))

app.use(express.json())

app.use(cookieParser())

app.get("/", (req:Request, res:Response)=>{
    res.send("server working here").status(200)
})

app.use("/api/v1/auth", authRouter)

const PORT = process.env.PORT

app.listen(PORT, ()=>{
    console.log(`sever is working on http://127.0.0.1:${PORT}`)
})