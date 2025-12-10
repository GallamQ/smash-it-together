// ! IMPORTS ! \\

import { NextFunction, Request, Response } from "express";
import { db } from "../models/m_index";
import { Op } from "sequelize";



// ! AJOUT D'UN PERSONNAGE ! \\

export const addCharacter = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { name } = req.body;

        if (!name) {
            const error = new Error("Le nom du personnage est requis !");
            (error as any).status = 400;
            throw error;
        }

        const character = await db.Character.create({
            name,
            image: "https://example.com/default-image.png"
        });
        res.status(201).json(character);
    } catch (error) {
        next(error);
    }
}



// ! AFFICHER TOUS LES PERSONNAGES ! \\

export const getAllCharacters = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { page = 1, limit = 10, name } = req.query;

        const pageNumber = parseInt(page as string, 10);
        const limitNumber = parseInt(limit as string, 10);

        const offset = (pageNumber - 1) * limitNumber;

        const where: any = {};
        if (name) {
            where.name = { [Op.like]: `%${name}%` };
        }

        const { count, rows } = await db.Character.findAndCountAll({
            limit: limitNumber,
            offset
        });

        res.status(200).json({
            total: count,
            page: pageNumber,
            limit: limitNumber,
            characters: rows
        });
    } catch (error) {
        next(error);
    }
}



// ! AFFICHER UN PERSONNAGE PAR ID ! \\

export const getCharacterById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;

        const character = await db.Character.findByPk(id);

        if (!character) {
            const error = new Error("Personnage introuvable !");
            (error as any).status = 404;
            throw error;
        }

        res.status(200).json(character);
    } catch (error) {
        next(error);
    }
}



// ! MODIFIER UN PERSONNAGE ! \\

export const updateCharacter = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const { name } = req.body;

        if (!name) {
            const error = new Error("Le nom du personnage est requis !");
            (error as any).status = 400;
            throw error;
        }

        const character = await db.Character.findByPk(id);

        if (!character) {
            const error = new Error("Personnage introuvable !");
            (error as any).status = 404;
            throw error;
        }

        character.name = name;
        await character.save();

        res.status(200).json({ message: "Personnage mis à jour avec succès !" });
    } catch (error) {
        next(error);
    }
}



// ! SUPPRIMER UN PERSONNAGE ! \\

export const deleteCharacter = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;

        const character = await db.Character.findByPk(id);

        if (!character) {
            const error = new Error("Personnage introuvable !");
            (error as any).status = 404;
            throw error;
        }

        await character.destroy();

        res.status(200).json({ message: "Personnage supprimé avec succès !" });
    } catch (error) {
        next(error);
    }
}