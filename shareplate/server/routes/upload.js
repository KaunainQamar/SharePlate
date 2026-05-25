import { Router } from 'express';
import { uploadImage, uploadBase64 } from '../controllers/uploadController.js';
import { protect } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = Router();

router.post('/image', protect, upload.single('file'), uploadImage);
router.post('/base64', protect, uploadBase64);

export default router;
