// ! IMPORTS ! \\

import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";



// ! INITIALISATION DES VARIABLES D'ENVIRONNEMENT ! \\

dotenv.config();



// ! RAFRAICHIR LE TOKEN ! \\

export const refreshToken = (req: Request, res: Response, next: NextFunction) => {
    const { refreshToken } = req.body;

    if (!refreshToken) {
        const error = new Error("Nouveau token manquant !");
        (error as any).status = 401;
        throw error;
    }

    try {
        const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET!) as { id: number };

        const newAccessToken = jwt.sign(
            { id: decoded.id },
            process.env.JWT_SECRET!,
            { expiresIn: "15m" }
        );

        res.status(200).json({ accessToken: newAccessToken });
    } catch (error) {
        next(error)
    }
}