// Import all dependencies
import express from "express";
import * as dotenv from "dotenv";
import cors from "cors";
import langChainRoutes from './routes/langChainRoutes.js';



// Create express app
const app = express();
// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
dotenv.config();
// Routes

app.use('/api/v1/langchain', langChainRoutes);



app.listen(5000, () => {
    console.log("Server is running on port 5000");
});