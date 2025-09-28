import express from 'express';
import { invokeRequest, promptTemplateRequest, outputParserRequest } from '../controllers/langChainController.js';

const router = express.Router();






router.post('/invoke', invokeRequest);
router.post('/prompt-template', promptTemplateRequest);
router.post('/output-parser', outputParserRequest);


export default router;