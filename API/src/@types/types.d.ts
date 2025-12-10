// ! IMPORTS ! \\

import { CreationOptional, InferAttributes, InferCreationAttributes, Model } from "sequelize";



// ! TABLE "PLAYERS" ! \\

export interface Player
    extends Model<InferAttributes<Player>, InferCreationAttributes<Player>> {
        id: CreationOptional<number>;
        firstName: string;
        lastName: string;
        username: string;
        birthDate: Date;
        email: string;
        password: string;
        winRate: CreationOptional<number>;
        favoriteCharacter: number;
        role: string;
    }



// ! TABLE "MATCHES" ! \\

export interface Match
    extends Model<InferAttributes<Match>, InferCreationAttributes<Match>> {
        id: CreationOptional<number>;
        player1Id: number;
        character1Id: number;
        player2Id: number;
        character2Id: number;
        result: 'player1' | 'player2' | 'draw';
        date: CreationOptional<Date>;
    }



// ! TABLE "CHARACTERS" ! \\

export interface Character
    extends Model<InferAttributes<Character>, InferCreationAttributes<Character>> {
        id: CreationOptional<number>;
        name: string;
        image: string;
    }



// ! EXTENSION DE L'INTERFACE REQUEST D'EXPRESS ! \\
declare global {
    namespace Express {
        interface Request {
            user?: {
                id: number;
                email: string;
                role: string;
            };
        }
    }
}