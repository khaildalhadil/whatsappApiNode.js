import express from 'express'
import { ReceivedMessage, VerifToken } from '../controllers/whatsappControllers.js';

export const appRoute = express.Router();

appRoute.get("/", VerifToken)
appRoute.post("/", ReceivedMessage)