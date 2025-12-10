// ! IMPORTS ! \\ 

import { Sequelize } from "sequelize";
import dotenv from "dotenv";
import { Player } from "./m_player";
import { Match } from "./m_match";
import { Character } from "./m_character";



// ! CHARGEMENT DES VARIABLES D'ENVIRONNEMENTS ! \\

dotenv.config();



// ! INITIALISATION DE SEQUELIZE ! \\

const sequelize = new Sequelize(
    process.env.DB_NAME!,
    process.env.DB_USER!,
    process.env.DB_PASSWORD!,
    {
        host: process.env.DB_HOST!,
        dialect: "postgres",
        logging: false
    }
);



// ! INITIALISATION DES MODÈLES ! \\

const PlayerModel = Player(sequelize);
const MatchModel = Match(sequelize);
const CharacterModel = Character(sequelize);



// ! DÉFINITION DES RELATIONS ! \\

PlayerModel.belongsTo(CharacterModel, {
    foreignKey: "favoriteCharacter",
    as: "favoriteCharacterDetails"
})



// ! EXPORT DES MODÈLES ET DE SEQUELIZE ! \\

export const db = {
    sequelize,
    Player: PlayerModel,
    Match: MatchModel,
    Character: CharacterModel
}