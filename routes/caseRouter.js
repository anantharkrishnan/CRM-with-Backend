const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const {createCase,getAllCases,getCaseById,updateCase,deleteCase} = require("../controllers/caseController");

const caseRouter = express.Router();

// Routes
caseRouter.post("/create", authMiddleware("admin"), createCase);
caseRouter.get("/all", authMiddleware(), getAllCases);
caseRouter.get("/:id", authMiddleware(),getCaseById);
caseRouter.put("/update/:id", authMiddleware(),updateCase);
caseRouter.delete("/delete/:id", authMiddleware("admin"),deleteCase);

module.exports =caseRouter;
