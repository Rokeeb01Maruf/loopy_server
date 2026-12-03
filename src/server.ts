import express from "express"
import dontenv from "dotenv"
import type{Request, Response} from "express"

dontenv.config()
const app = express()

app.use(express.json())

app.get("/", (req:Request, res:Response)=>{
    res.send("server working").status(200)
})

const PORT = process.env.PORT

app.listen(PORT, ()=>{
    console.log(`sever is working on http://127.0.0.1:${PORT}`)
})