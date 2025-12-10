// ! IMPORTS ! \\

import { NextFunction, Request, Response } from "express";
import dotenv from "dotenv";



// ! INITIALISATION DES VARIABLES D'ENVIRONNEMENT ! \\

dotenv.config();



// ! CRÉATION DU MIDDLEWARE DE GESTION DES ERREURS ! \\

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    console.error("Erreur capturée : ", err);

    const statusCode = err.status || 500;

    res.status(statusCode).json({
        message: err.message || "Erreur interne au serveur !",
        stack: process.env.NODE_ENV === "production" ? undefined : err.stack
    });
}