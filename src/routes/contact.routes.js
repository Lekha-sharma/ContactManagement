import express from "express"
import { verifyJwt } from "../middleware/auth.middleware.js"
import { createContactController, getContactsController, getSpecificContactController, updateContactController } from "../controllers/contact.controllers.js"
import { getSpecificContact } from "../services/contacts.service.js"
import { verify } from "node:crypto"

const contactsRouter = express.Router()

contactsRouter.get("/contactsList", verifyJwt, getContactsController)

contactsRouter.post("/createContact", verifyJwt, createContactController)

contactsRouter.get("/:contactId", verifyJwt, getSpecificContactController)

contactsRouter.patch("/:contactId",verifyJwt, updateContactController)
export default contactsRouter;