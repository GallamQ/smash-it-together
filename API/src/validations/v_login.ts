// ! IMPORTS ! \\

import * as yup from "yup";



// ! CRÉATION DU SCHÉMA DE VALIDATION DE LOGIN ! \\

export const loginSchema = yup.object({
    email: yup
        .string()
        .email("L'email doit être valide !")
        .required("L'email est requis !"),
    password: yup
        .string()
        .min(8, "Le mot de passe doit contenir au moins 8 caractères !")
        .matches(/[A-Z]/, "Le mot de passe doit contenir au moins une majuscule !")
        .matches(/[0-9]/, "Le mot de passe doit contenir au moins un chiffre !")
        .matches(/[@$!ù*?#&]/, "Le mot de passe doit contenir au moins un caractère spécial (@ $ ! ù * ? # &) !")
        .required("Le mot de passe est requis !")
});