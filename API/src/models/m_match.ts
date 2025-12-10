// ! IMPORTS ! \\

import { DataTypes, Sequelize } from "sequelize";
import { Match as MatchAttributes } from "../@types/types"



// ! CONFIGURATION DU MODÈLE "MATCH" ! \\

export const Match = (sequelize: Sequelize) => {
    const MatchModel = sequelize.define<MatchAttributes>(
        'Match',
        {
            id: {
                type: DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true
            },
            player1Id: {
                type: DataTypes.INTEGER,
                allowNull: false
            },
            character1Id: {
                type: DataTypes.INTEGER,
                allowNull: false
            },
            player2Id: {
                type: DataTypes.INTEGER,
                allowNull: false
            },
            character2Id: {
                type: DataTypes.INTEGER,
                allowNull: false
            },
            result: {
                type: DataTypes.ENUM('player1', 'player2', 'draw'),
                allowNull: false
            },
            date: {
                type: DataTypes.DATE,
                allowNull: false,
                defaultValue: DataTypes.NOW
            }
        },
        {
            tableName: 'matches',
            timestamps: false
        }
    );

    return MatchModel;
}