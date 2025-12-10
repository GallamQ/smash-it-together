// ! IMPORTS ! \\

import { NextFunction, Request, Response } from "express";
import { AnySchema } from "yup";



// ! CRÉATION DU MIDDLEWARE DE LOGIN ! \\

export const validate = (schema: AnySchema) => async (req: Request, res: Response, next: NextFunction) => {
    try {
        await schema.validate(req.body, { abortEarly: false });
        next();
    } catch (error: any) {
        const validationError = new Error("Erreur de validation du login !");
        (validationError as any).status = 400;
        (validationError as any).details = error.errors;
        next(validationError);
    }
}