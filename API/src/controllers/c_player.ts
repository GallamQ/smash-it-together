// ! IMPORTS ! \\

import { NextFunction, Request, Response } from "express";
import nodemailer from "nodemailer";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { db } from "../models/m_index";
import dotenv from "dotenv";



// ! INITIALISATION DES VARIABLES D'ENVIRONNEMENT ! \\

dotenv.config();


// ! CONFIGURATION DE NODEMAILER ! \\

const transporter = nodemailer.createTransport({
    host: 'sandbox.smtp.mailtrap.io',
    port: 2525,
    auth: {
        user: process.env.EMAIL_USER!,
        pass: process.env.EMAIL_PASS!
    }
});



// ! CRÉATION D'UN JOUEUR ! \\

export const createPlayer = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { firstName, lastName, username, birthDate, email, password, favoriteCharacter, role } = req.body;

        if (!firstName || !lastName || !username || !birthDate || !email || !password || !favoriteCharacter) {
            const error = new Error("Tous les champs sont requis !");
            (error as any).status = 400;
            throw error;
        }

        // ? HASHAGE DU MOT DE PASSE ? \\
        const hashedPassword = await bcrypt.hash(password, 10);

        // ? CRÉATION DU PROFIL ? \\
        const player = await db.Player.create({
            firstName,
            lastName,
            username,
            birthDate,
            email,
            password: hashedPassword,
            favoriteCharacter,
            role
        });

        // ? MAIL DE CONFIRMATION ? \\
        await transporter.sendMail({
            from: "no-reply@SmashItTogether.be",
            to: email,
            subject: "Bienvenue sur Smash It Together !",
            text: `Bonjour ${firstName}, votre compte a été créé avec succès ! Que les spikes vous soient favorables sur Smash It Together.`
        });

        res.status(201).json({ message: "Utilisateur créé avec succès : ", player });
    } catch (error) {
        next(error);
    }
}



// ! AFFICHAGE DE TOUS LES JOUEURS ! \\

export const getAllPlayers = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const players = await db.Player.findAll();
        res.status(200).json(players);
    } catch (error) {
        next(error);
    }
}



// ! AFFICHAGE D'UN JOUEUR PAR ID ! \\

export const getPlayerById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;

        const player = await db.Player.findByPk(id);

        if (!player) {
            const error = new Error("Joueur introuvable !");
            (error as any).status = 404;
            throw error;

        }

        res.status(200).json(player);
    } catch (error) {
        next(error);
    }
}



// ! MODIFICATION D'UN JOUEUR ! \\

export const updatePlayer = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const { firstName, lastName, username, birthDate, email, password, favoriteCharacter } = req.body;

        const player = await db.Player.findByPk(id);

        if (!player) {
            const error = new Error("Joueur introuvable !");
            (error as any).status = 404;
            throw error;
        }

        // ? VÉRIFICATION DES CHAMPS PUT ? \\
        if (req.method === "PUT") {
            const error = new Error("Tous les champs sont requis !");
            (error as any).status = 400;
            throw error;
        }

        // ? MISE À JOUR DES CHAMPS FOURNIS ? \\
        if (firstName !== undefined) player.firstName = firstName;
        if (lastName !== undefined) player.lastName = lastName;
        if (username !== undefined) player.username = username;
        if (birthDate !== undefined) player.birthDate = birthDate;
        if (email !== undefined) player.email = email;
        if (favoriteCharacter !== undefined) player.favoriteCharacter = favoriteCharacter;

        // ? HASHAGE SI NOUVEAU MOT DE PASSE ? \\
        if (password !== undefined) {
            const hashedPassword = await bcrypt.hash(password, 10);
            player.password = hashedPassword;
        }

        // ? SAUVEGARDE DES MODIFICATIONS ? \\
        await player.save();

        // ? EMAIL DE CONFIRMATION ? \\
        await transporter.sendMail({
            from: "no-reply@SmashItTogether.be",
            to: player.email,
            subject: "Modification de votre compte Smash It Together",
            text: `Bonjour ${player.firstName}, vos informations ont été mises à jour avec succès !`
        });

        res.status(200).json({ message: "Joueur mis à jour avec succès !" });
    } catch (error) {
        next(error);
    }
}



// ! SUPPRESSION D'UN JOUEUR ! \\

export const deleteplayer = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;

        const player = await db.Player.findByPk(id);

        if (!player) {
            const error = new Error("Joueur introuvable !");
            (error as any).status = 404;
            throw error;
        }

        await player.destroy();

        // ? MAIL DE CONFIRMATION ? \\
        await transporter.sendMail({
            from: "no-reply@SmashItTogether.be",
            to: player.email,
            subject: "Suppression de votre compte Smash It Together",
            text: `Bonjour ${player.firstName}, votre compte a été supprimé avec succès ! C'est juste dommage de rage quit de la sorte... (get good)`
        });

        res.status(200).json({ message: "Joueur supprimé avec succès !" });
    } catch (error) {
        next(error);
    }
}



// ! LOGIN DU JOUEUR ! \\

export const loginPlayer = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            const error = new Error("Email et mot de passe requis !");
            (error as any).status = 400;
            throw error;
        }

        const player = await db.Player.findOne({ where: { email } });

        if (!player) {
            const error = new Error("Joueur introuvable !");
            (error as any).status = 404;
            throw error;
        }

        // ? VÉRIFICATION DU MOT DE PASSE ? \\
        const isPasswordValid = await bcrypt.compare(password, player.password);
        
        if (!isPasswordValid) {
            const error = new Error("Mot de passe incorrect !");
            (error as any).status = 401;
            throw error;
        }

        // ? GÉNÉRATION DU TOKEN ? \\
        const token = jwt.sign(
            { id: player.id, email: player.email, role: player.role },
            process.env.JWT_SECRET!,
            { expiresIn: "1h" }
        );

        res.status(200).json({ message: "Connexion réussie !", token });
    } catch (error) {
        next(error);
    }
}