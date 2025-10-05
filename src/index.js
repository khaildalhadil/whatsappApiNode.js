import { appRoute } from './routes/routes.js';
import express from 'express'
// require('dotenv').config();
import dotenv from 'dotenv'
dotenv.config();

const app = express();
const port = process.env.PORT || 2000;

app.use(express.json());
app.use("/webhook", appRoute);

app.listen(port, ()=> {console.log("Listen in port " + port)});