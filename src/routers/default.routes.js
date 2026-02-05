import express from "express";

import * as wineController from "../controllers/wine.controller.js";

const router = express.Router();

// router.get("/", (req, res) => {
//     res.render("default", {
//         title: "MVC Starter App",
//         subtitle: "Express + EJS + Static Assets"
//     });
// });

// get wine by id
router.get("/wines/:id", wineController.getWineById);
router.put("/wines/:id", wineController.updateWine)

// get all wines
router.get("/wines", wineController.getAllWines);


router.post("/wines", wineController.createWine)

router.delete("/wines/:id", wineController.deleteWine)

export default router;