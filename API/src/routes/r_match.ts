// ! IMPORTS ! \\

import express from "express";
import { authenticate } from "../middlewares/mw_authenticate";
import { checkRole } from "../middlewares/mw_role";
import { createMatch, deleteMatch, getAllMatches, getMatchById, updateMatch } from "../controllers/c_match";



// ! CRÉATION DES ROUTES "MATCH" ! \\

const router = express.Router();

router.route("/")
    // ? CRÉER UN MATCH ? \\
    .post(authenticate, checkRole("admin"), createMatch)

    // ? AFFICHER TOUS LES MATCHES ? \\
    .get(getAllMatches);



router.route("/:id")
    // ? AFFICHER UN MATCH PAR ID ? \\
    .get(getMatchById)

    // ? MISE À JOUR DES DONNÉES D'UN MATCH ? \\
    .put(authenticate, checkRole("admin"), updateMatch)
    .patch(authenticate, checkRole("admin"), updateMatch)

    // ? SUPPRIMER UN MATCH ? \\
    .delete(authenticate, checkRole("admin"), deleteMatch);



// ! EXPORTS ! \\

export default router;