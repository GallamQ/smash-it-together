// ! IMPORTS ! \\

import { DataTypes, Sequelize } from "sequelize";
import { Character as CharacterAttributes } from "../@types/types";



// ! CONFIGURATION DU MODÈLE "CHARACTER" ! \\

export const Character = (sequelize: Sequelize) => {
    const CharacterModel = sequelize.define<CharacterAttributes>(
        'Character',
        {
            id: {
                type: DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true
            },
            name: {
                type: DataTypes.STRING,
                allowNull: false
            },
            image: {
                type: DataTypes.STRING,
                allowNull: true
            }
        },
        {
            tableName: 'characters',
            timestamps: false
        }
    );

    return CharacterModel
}