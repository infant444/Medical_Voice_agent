import { Request,Response,NextFunction } from "express";
import { prisma } from "../lib/prisma";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export class authController {
      static async CreateUser(req: Request, res: Response, next: NextFunction) {
    try {
      const { name, email,password } = req.body;
      console.log(email)
      if (!name || !email) {
        return next({ status: 400, message: "Required fields missing" });
      }
      const existingUser = await prisma.user.findUnique({ where: { email } });
      if (existingUser) {
        return next({ status: 409, message: "User already exists" });
      }
      const hashedPassword = await bcrypt.hash(password, 10);

      const newUser = await prisma.user.create({
        data: {
          name: name,
          email,
          password: hashedPassword,
          
          },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          package:true,
          isActive: true,
          createdAt: true
        }
      });

      res.json(generateUserToken(newUser));
    } catch (err) {
      next(err);
    }
  }
  static async login(req: Request, res: Response, next: NextFunction) {
    try {
       const { email, password } = req.body;

      if (!email || !password) {
        return next({ status: 400, message: "Email and password required" });
      }

      const user = await prisma.user.findUnique({ where: { email } });

      if (!user) {
        return next({ status: 404, message: "User does not exist" });
      }

      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        return next({ status: 401, message: "Password mismatch" });
      }

      const updatedUser = await prisma.user.update({
        where: { id: user.id },
        data: { isActive: true }
      });


      res.json(generateUserToken(updatedUser));


    } catch (error) {
      next(error);
    }
  }
  static async logout(req: any, res: Response, next: NextFunction) {
    try {
      const userId = req.user.id;
      console.log("Hi")
      await prisma.user.update({
        where: { id: userId },
        data: { isActive: false }
      });

      res.json({ message: "Logout successful" });
    } catch (error) {
      next(error);
    }
  }
}
// 🔐 TOKEN GENERATOR
const generateUserToken = (user: any) => {
  if (!process.env.JWT_USER_AUTH) {
    throw new Error("JWT_USER_AUTH not configured");
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_USER_AUTH,
    { expiresIn: "7d" }
  );

  return {
    user_id: user.id,
    full_name: user.name,
    email: user.email,
    package:user.package,
    token
  };
};
