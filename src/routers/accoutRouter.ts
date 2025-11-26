import express from "express";
import {accountController} from "../controllers/AccountController.ts";
import {changePasswordSchema, createReaderSchema, updateReaderSchema} from "../utils/joiSchemas.ts";
import {bodyValidator} from "../middleware/bodyValidator.ts";


export const accountRouter = express.Router();

const controller = accountController;


accountRouter.post("/", bodyValidator(createReaderSchema), controller.createReader);
accountRouter.get("/byId", controller.getAccountById);
accountRouter.delete("/", controller.removeAccount);
accountRouter.patch("/password", bodyValidator(changePasswordSchema), controller.changePassword);
accountRouter.patch("/update", bodyValidator(updateReaderSchema), controller.editAccount);