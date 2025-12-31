const express = require("express");
const authMiddleware= require("../middlewares/authMiddleware")
const {createCustomer,getAllCustomers,getCustomerById,updateCustomer,deleteCustomer} = require("../controllers/customerController");

const customerRouter = express.Router();

// Routes
customerRouter.post("/create", authMiddleware("admin"), createCustomer);
customerRouter.get("/all", authMiddleware(), getAllCustomers);
customerRouter.get("/:id", authMiddleware(), getCustomerById);
customerRouter.put("/update/:id", authMiddleware(), updateCustomer);
customerRouter.delete("/delete/:id", authMiddleware(), deleteCustomer);

module.exports = customerRouter;
