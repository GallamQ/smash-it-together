// ! IMPORTS ! \\

import { NextFunction, Request, Response } from "express";
import { db } from "../models/m_index";
import { Op } from "sequelize";



// ! CRÉER UN MATCH ! \\

export const createMatch = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { player1Id, character1Id, player2Id, character2Id, result } = req.body;

        if (!player1Id || !character1Id || !player2Id || !character2Id || !result) {
            const error = new Error("Tous les champs sont requis !");
            (error as any).status = 400;
            throw error;
        }

        const match = await db.Match.create({
            player1Id,
            character1Id,
            player2Id,
            character2Id,
            result
        });

        res.status(201).json({ message: "Match créé avec succès !", match });
    } catch (error) {
        next(error);
    }
}



// ! AFFICHER TOUS LES MATCHES ! \\

export const getAllMatches = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { page = 1, limit = 10, playerId, result } = req.query;

        const pageNumber = parseInt(page as string, 10);
        const limitNumber = parseInt(limit as string, 10);

        const offset = (pageNumber - 1) * limitNumber;

        const where: any= {};
        if (playerId) {
            where[Op.or] = [
                { player1Id: playerId },
                { player2Id: playerId }
            ];
        }

        if (result) {
            where.result = result;
        }

        const { count, rows } = await db.Match.findAndCountAll({
            where,
            limit: limitNumber,
            offset
        });

        res.status(200).json({
            total: count,
            page: pageNumber,
            limit: limitNumber,
            matches: rows
        });
    } catch (error) {
        next(error);
    }
}



// ! AFFICHER UN MATCH PAR ID ! \\

export const getMatchById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const match = await db.Match.findByPk(id);

        if (!match) {
            const error = new Error("Match introuvable !");
            (error as any).status = 404;
            throw error;
        }

        res.status(200).json(match);
    } catch (error) {
        next(error);
    }
}



// ! METTRE À JOUR UN MATCH ! \\

export const updateMatch = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const { player1Id, character1Id, player2Id, character2Id, result } = req.body;

        const match = await db.Match.findByPk(id);

        if (!match) {
            const error = new Error("Match introuvable !");
            (error as any).status = 404;
            throw error;
        }

        // ? VÉRIFICATION DES CHAMPS PUT ? \\
        if (req.method === "PUT" && (!player1Id || !character1Id || !player2Id || !character2Id || !result)) {
            const error = new Error("Tous les champs sont requis !");
            (error as any).status = 400;
            throw error;
        }

        // ? MISE À JOUR DES CHAMPS FOURNIS ? \\
        if (player1Id !== undefined) match.player1Id = player1Id;
        if (character1Id !== undefined) match.character1Id = character1Id;
        if (player2Id !== undefined) match.player2Id = player2Id;
        if (character2Id !== undefined) match.character2Id = character2Id;
        if (result !== undefined) match.result = result;

        // ? SAUVEGARDE DES MODIFICATIONS ? \\
        await match.save();
        
        res.status(200).json({ message: "Match mis à jour avec succès !", match });
    } catch (error) {
        next(error);
    }
}



// ! SUPPRIMER UN MATCH ! \\

export const deleteMatch = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;

        const match = await db.Match.findByPk(id);

        if (!match) {
            const error = new Error("Match introuvable !");
            (error as any).status = 404;
            throw error;
        }

        await match.destroy();
        res.status(200).json({ message: "Match supprimé avec succès !" });
    } catch (error) {
        next(error);
    }
}