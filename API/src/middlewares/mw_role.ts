// ! IMPORTS ! \\

import { NextFunction, Request, Response } from "express"



// ! CRÉATION DU MIDDLEWARE DE RÔLE ! \\

export const checkRole = (requiredRole: string, allowSelf = false) => {
    return (req:Request, res: Response, next: NextFunction) => {
        try {
            const userRole = req.user?.role;
            const userId = req.user?.id;
            const targetId = parseInt(req.params.id, 10);

            if (!userRole) {
                const error = new Error("Action non autorisée ! Rôle introuvable.");
                (error as any).status = 401;
                throw error;
            }

            // ? VÉRIFIER SI L'UTILISATEUR EST SUPER ADMIN ? \\
            if (userRole === "super_admin") {
                return next();
            }

            // ? VÉRIFIER SI L'UTILISATEUR A LE RÔLE REQUIS ? \\
            if (userRole === requiredRole) {
                // * VÉRIFIER SI L'UTILISATEUR CIBLE SES PROPRES DONNÉES SI "ALLOWSELF" EST ACTIVÉ * \\
                if (allowSelf && userId === targetId) {
                    return next();
                }
            }

            const error = new Error("Accès refusé ! Vous n'êtes pas autorisé à effectuer cette action.");
            (error as any).status = 403;
            throw error;
        } catch (error) {
            next(error);
        }
    }
}