// ! IMPORTS ! \\

import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";



// ! INITIALISATION DES VARIABLES D'ENVIRONNEMENT ! \\

dotenv.config();



// ! CRÉATION DU MIDDLEWARE D'AUTHENTIFICATION ! \\

export const authenticate = (req: Request, res: Response, next: NextFunction) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];

        if (!token) {
            const error = new Error("Accès refusé ! Aucun token trouvé.");
            (error as any).status = 401;
            throw error;
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { id: number; email: string; role: string };

        req.user = decoded;

        next();
    } catch (error) {
        if (error instanceof Error && (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError")) {
            const jwtError = new Error("Token invalide ou expiré !");
            (jwtError as any).status = 403;
            return next(jwtError);
        }

        next(error);
    }
}