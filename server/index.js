import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import connectDB from './config/db.js';
import { env } from './config/env.js';
import routes from './routes/index.js';
import sendResponse from './utils/sendResponse.js';


const app = express();
const allowedOrigin = env.FRONTEND_URL;
connectDB();

// middlewares
app.use(cors({
    origin: allowedOrigin,
    credentials: true
}))
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cookieParser());

app.use('/api', routes);

app.use((req, res, next) => {
    return sendResponse(res, 404, false, "Page Not Found");
})

const PORT = env.PORT;
app.listen(PORT, () => console.log(`Server Started on port: ${PORT}`));
