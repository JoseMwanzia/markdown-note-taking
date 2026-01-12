import express from 'express';
const router = express.Router();
import {uploadMarkdown} from '../src/uploader';
import { uploadMarkDownPost } from '../controller/uploadFile';
import { handleMulterErrors } from '../utils/multerErrors';

// 'md_file' must match the 'name' attribute in your HTML form's input field
router.post('/file', uploadMarkdown.single('md_file'), uploadMarkDownPost, handleMulterErrors);

export default router