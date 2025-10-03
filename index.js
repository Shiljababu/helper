import express from "express"
import { connectDB } from "./db/connectionDB.js"
import userRouter from "./routes/userRouter.js"
const app = express()
app.use(express.json())
app.use('/',userRouter)
app.get('/',(req, res)=>{
    res.send("server created successfully")
})
const PORT = process.env.PORT || 3000;
    (async () => {
  await connectDB()
    app.listen(PORT, ()=>{
        console.log(`Server running at http://localhost:${PORT}`);
        
    })
    })()