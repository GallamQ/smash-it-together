// ! IMPORTS ! \\

import jwt from "jsonwebtoken";
import dotenv from "dotenv";



// ! INITIALISATION DES VARIABLES D'ENVIRONNEMENT ! \\

dotenv.config();



// ! CRÉATION D'UN OUTIL DE GESTION DES TOKENS ! \\

export const generateTokens = (user: any) => {
    const accessToken = jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        process.env.JWT_SECRET!,
        { expiresIn: "15m" }
    );

    const refreshToken = jwt.sign(
        { id: user.id },
        process.env.JWT_REFRESH_SECRET!,
        { expiresIn: "7d" }
    );

    return { accessToken, refreshToken };
}