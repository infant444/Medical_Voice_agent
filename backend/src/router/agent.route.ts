import { Router } from "express";
import asyncHandler from 'express-async-handler';
import { AgentController } from "../controller/agent.controller";

const route=Router();

route.post('/selectSpecialist',asyncHandler(AgentController.selectSpecialist));

export default route