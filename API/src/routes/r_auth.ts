// ! IMPORTS ! \\

import express from "express";
import { refreshToken } from "../controllers/c_auth";
import { loginSpeedLimiter } from "../middlewares/mw_security";



// ! CRÉATION DE LA ROUTE "RAFRAICHISSEMENT DE TOKEN" ! \\

const router = express.Router();

router.route("/refresh")
    .post(loginSpeedLimiter, refreshToken);



// ! EXPORTS ! \\

export default router;