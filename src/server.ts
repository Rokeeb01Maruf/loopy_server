import express from "express"
import dontenv from "dotenv"
import type { Request, Response } from "express"
import authRouter from "./routes/auth.routes.js"
import cors from "cors"
import cookieParser from "cookie-parser"
import http from "http"
import { WebSocketServer } from "ws"
import { verifyAccessToken } from "../utils/jwt.js"
import { getUserById } from "./repositories/auth.repo.js"

dontenv.config()
const app = express()

app.use(cors({
    origin: process.env.FRONTEND,
    credentials: true
}))

app.use(express.json())

app.use(cookieParser())

const httpServer = http.createServer(app)

const wss = new WebSocketServer({ server: httpServer })

wss.on("connection", (socket) => {
    console.log("client connected")

    socket.on("close", (code, reason) => {
        console.log("client disconnected")
        console.log(code, reason)
    })

    socket.on("message", async(message) => {
        const data = JSON.parse(message.toString())

        if (data.type === "Auth") {
            try {
                const payload = verifyAccessToken(data.token);
                (socket as any).userId = payload.userId

                const user = await getUserById((socket as any).userId)
                if(!user){
                    socket.send(JSON.stringify({
                        type : "Auth",
                        success : false,
                        user : {}
                    }))
                    socket.close(1008, "user not found")
                    return
                }
                socket.send(JSON.stringify({
                    type : "Auth",
                    success : true,
                    user : user
                }))
                return
            } catch (error) {
                socket.close(1008, "Unauthorized")
                return;
            }
        }

        if (!(socket as any).userId) {
            socket.close(1008, "Unauthorized");
            return;
        }
    })
})


app.get("/", (req: Request, res: Response) => {
    res.status(200).send("server working here")
})

app.use("/api/v1/auth", authRouter)

const PORT = process.env.PORT

httpServer.listen(PORT, () => {
    console.log(`sever is working on http://127.0.0.1:${PORT}`)
})