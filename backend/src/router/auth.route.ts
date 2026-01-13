import { Router } from "express";
import asyncHandler from 'express-async-handler'
import { authController } from "../controller/auth.controller";
import authMiddleware from "../middleware/auth.middleware";
const route=Router();

route.post('/login',asyncHandler(authController.login));
route.post('/signup',asyncHandler( authController.CreateUser));
route.post("/logout",authMiddleware,authController.logout)

export default route;