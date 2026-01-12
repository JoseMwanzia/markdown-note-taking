import express from 'express';
import {uploadMarkdown} from './src/uploader';
import path from 'path';
import cors from 'cors';
import 'dotenv/config'
import { uploadMarkDownPost } from './controller/uploadFile';
import { handleMulterErrors } from './utils/multerErrors';

const app = express();
app.use(cors())
app.use(express.json())
const PORT = process.env.PORT || 3000;

// Ensure express can serve static files if you want to access uploaded files later
app.use(express.static(path.join(__dirname, '..', 'public')));

// 'md_file' must match the 'name' attribute in your HTML form's input field
app.post('/file', uploadMarkdown.single('md_file'), uploadMarkDownPost, handleMulterErrors);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
