import express from "express"
import dontenv from "dotenv"
import type{Request, Response} from "express"
import authRouter from "./routes/auth.routes.js"
import cors from "cors"
import cookieParser from "cookie-parser"
import http from "http"
import { WebSocketServer } from "ws"
import { json } from "zod";

dontenv.config()
const app = express()

app.use(cors({
    origin : process.env.FRONTEND,
    credentials : true
}))

app.use(express.json())

app.use(cookieParser())

const httpServer = http.createServer(app)

const wss = new WebSocketServer({ server : httpServer })

wss.on("connection", (socket)=>{
    console.log("client connected")

    socket.on("close", ()=>{
        console.log("client disconnected")
    })

    socket.on("message", (message)=>{
        const data = JSON.parse(message.toString())
        if(data.type === "Auth"){
            console.log(data.token)
        }
    })
})

app.get("/", (req:Request, res:Response)=>{
    res.status(200).send("server working here")
})

app.use("/api/v1/auth", authRouter)

const PORT = process.env.PORT

httpServer.listen(PORT, ()=>{
    console.log(`sever is working on http://127.0.0.1:${PORT}`)
})