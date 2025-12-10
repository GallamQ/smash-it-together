// ! IMPORTS ! \\

import express from 'express';
import dotenv from 'dotenv';
import { db } from './models/m_index';
import r_character from "./routes/r_character";
import r_player from "./routes/r_player";
import r_match from "./routes/r_match";
import r_auth from "./routes/r_auth";
import { errorHandler } from './middlewares/mw_error';
import cors from 'cors';
import { globalLimiter } from "./middlewares/mw_security";



// ! INITIALISATION DES VARIABLES D'ENVIRONNEMENT ! \\

dotenv.config();



// ! INITIALISATION DE L'APPLICATION EXPRESS ! \\

const app = express();
const PORT = process.env.PORT;



// ! INITIALISATION DES MIDDLEWARES ! \\

app.use(express.json());



// ! SÉCURITÉ : RATE LIMITER GLOBAL ! \\

app.use(globalLimiter);



// ! INITIALISATION DE CORS ! \\

app.use(cors({
    origin: 'http://localhost:4200',
    methods: 'GET,POST,PUT,DELETE',
    allowedHeaders: 'Content-Type, Authorization'
}))



// ! INITIALISATION DES ROUTES ! \\

app.use("/api/characters", r_character);
app.use("/api/players", r_player);
app.use("/api/matches", r_match);
app.use("/api/refresh", r_auth);



// ! GESTION DES ERREURS ! \\

app.use(errorHandler);



// ! TEST DE CONNEXION AU PORT ! \\

app.listen(PORT, () => {
    console.log(`Le serveur tourne sur le port ${PORT}`);
});



// ! SYNCHRONISATION DE LA BASE DE DONNÉES ! \\

db.sequelize
    .authenticate()
    .then(() => {
        console.log("Connexion à la base de donnée réussie !");
        return db.sequelize.sync({ alter: true });
    })
    .then(() => {
        console.log("Les modèles ont été synchronisés avec succès !");
    })
    .catch((error: Error) => {
        console.error("Erreur lors de la connexion à la base de données :", error.message);
        process.exit(1);
    })