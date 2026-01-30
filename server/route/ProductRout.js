import express from 'express' 

import { getallProduct  , PostPorduct} from '../controller/ProductController.js';

const router = express.Router();

router.get('/',getallProduct );


export default router ;