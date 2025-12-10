// ! IMPORTS ! \\

import { DataTypes, Sequelize } from "sequelize";
import { Player as PlayerAttributes } from "../@types/types";
import { format } from "date-fns";



// ! CONFIGURATION DU MODÈLE "PLAYER" ! \\

export const Player = (sequelize: Sequelize) => {
    const PlayerModel = sequelize.define<PlayerAttributes>(
        'Player',
        {
            id: {
                type: DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true
            },
            firstName: {
                type: DataTypes.STRING,
                allowNull: false
            },
            lastName: {
                type: DataTypes.STRING,
                allowNull: false
            },
            username: {
                type: DataTypes.STRING,
                allowNull: false,
                unique: true
            },
            birthDate: {
                type: DataTypes.DATE,
                allowNull: false,
                get() {
                    const rawDate = this.getDataValue("birthDate");
                    return rawDate ? format(new Date(rawDate), "dd-MM-yyyy") : null;
                }
            },
            email: {
                type: DataTypes.STRING,
                allowNull: false,
                unique: true
            },
            password: {
                type: DataTypes.STRING,
                allowNull: false
            },
            winRate: {
                type: DataTypes.FLOAT,
                allowNull: true,
                defaultValue: 0
            },
            favoriteCharacter: {
                type: DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: "characters",
                    key: "id"
                },
                onUpdate: "CASCADE",
                onDelete: "SET NULL"
            },
            role: {
                type: DataTypes.STRING,
                allowNull: false,
                defaultValue: "admin"
            }
        },
        {
            tableName: 'players',
            timestamps: false
        }
    );

    return PlayerModel;
}
