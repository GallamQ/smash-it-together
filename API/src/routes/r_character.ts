// ! IMPORTS ! \\

import express from "express";
import { addCharacter, deleteCharacter, getAllCharacters, getCharacterById, updateCharacter } from "../controllers/c_character";
import { authenticate } from "../middlewares/mw_authenticate";
import { checkRole } from "../middlewares/mw_role";



// ! CRÉATION DES ROUTES "PERSONNAGE" ! \\

const router = express.Router();

router.route("/")
    // ? AJOUTER UN PERSONNAGE ? \\
    .post(authenticate, checkRole("super_admin"), addCharacter)

    // ? AFFICHER TOUS LES PERSONNAGES ? \\
    .get(getAllCharacters);



router.route("/:id")
    // ? AFFICHER UN PERSONNAGE PAR ID ? \\
    .get(getCharacterById)

    // ? MODIFIER LES DONNÉES D'UN PERSONNAGE ? \\
    .put(authenticate, checkRole("super_admin"), updateCharacter)

    // ? SUPPRIMER UN PERSONNAGE ? \\
    .delete(authenticate, checkRole("super_admin"), deleteCharacter);



// ! EXPORTS ! \\

export default router;