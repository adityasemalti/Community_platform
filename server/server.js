import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDb from './db/connectDB.js';
import userRouter from './routes/userRoutes.js';
import postRouter from './routes/postRoutes.js';

dotenv.config();

const app = express();


app.use(express.json({ limit: "10mb" }));
app.use(cors());

app.use('/api/auth', userRouter);
app.use('/api/post', postRouter);


app.get('/', (req, res) => {
    res.send("Running Backend");
});

const PORT = process.env.PORT || 3000;

connectDb();
app.listen(PORT,()=>{
    console.log("Server is running on port 3000");
})
