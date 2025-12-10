// ! IMPORTS ! \\

import rateLimit from 'express-rate-limit';
import slowDown from 'express-slow-down';



// ! CONFIGURATION DES FONCTIONS DE SÉCURITÉ ! \\

// ? RATE LIMIT ? \\

export const globalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: "Trop de requêtes réessayez plus tard."
});


// ? SLOW DOWN ? \\

export const loginSpeedLimiter = slowDown({
    windowMs: 15 * 60 * 1000,
    delayAfter: 5,
    delayMs: 500
});