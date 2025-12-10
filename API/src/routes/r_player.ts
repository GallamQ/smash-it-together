// ! IMPORTS ! \\

import express from "express";
import { createPlayer, deleteplayer, getAllPlayers, getPlayerById, loginPlayer, updatePlayer } from "../controllers/c_player";
import { validate } from "../middlewares/mw_login";
import { loginSchema } from "../validations/v_login";
import { authenticate } from "../middlewares/mw_authenticate";
import { checkRole } from "../middlewares/mw_role";



// ! CRÉATION DES ROUTES "JOUEUR" ! \\

const router = express.Router();

router.route("/")
    // ? CRÉER UN JOUEUR ? \\
    .post(createPlayer)

    // ? AFFICHER TOUS LES JOUEURS ? \\
    .get(getAllPlayers);



router.route("/:id")
    // ? AFFICHER UN JOUEUR PAR ID ? \\
    .get(getPlayerById)

    // ? MODIFIER LES DONNÉES D'UN JOUEUR ? \\
    .put(authenticate, checkRole("admin", true), updatePlayer)
    .patch(authenticate, checkRole("admin", true), updatePlayer)

    // ? SUPPRIMER UN JOUEUR ? \\
    .delete(authenticate, checkRole("admin", true), deleteplayer);



router.route("/login")
    // ? LOGIN D'UN JOUEUR ? \\
    .post(validate(loginSchema), loginPlayer);



// ! EXPORTS ! \\

export default router;