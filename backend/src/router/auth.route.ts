import { Router } from "express";
import asyncHandler from 'express-async-handler'
import { authController } from "../controller/auth.controller";
const route=Router();

route.post('/login',asyncHandler(authController.login));
route.post('/signup',asyncHandler( authController.CreateUser));

export default route;