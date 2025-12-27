import express from 'express'
import {addBook,readBooks} from '../Controllers/bookControllers.js'

const router = express.Router();

router.post("/", addBook);
router.get("/", readBooks);

export default router;