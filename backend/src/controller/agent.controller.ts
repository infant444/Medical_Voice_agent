import { NextFunction, Request, Response } from "express";
import openai from "../config/openai.config";
import { AIDoctorAgents } from "../constant/list";

export class AgentController {
    static async selectSpecialist(req: Request, response: Response, next: NextFunction) {
        const {notes}=req.body
        try {
            const completion = await openai.chat.completions.create({
                model: 'openai/gpt-5.2',
                messages: [
                    {
                        role: 'system',
                        content: JSON.stringify(AIDoctorAgents),
                    },
                    {
                        role: 'user',
                        content: "User Notes/Symptoms:"+notes+",Depends on user notes and symptoms, please suggest list of doctors , Return Object in JSON only",
                    },
                ],
            });
            const rawRes=completion.choices[0].message;
            console.log(completion.choices[0].message);
            response.json(rawRes);
        } catch (error) {
            next(error);
        }
    }
}