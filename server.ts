import express from 'express';
import v8 from 'v8'
import path from 'path';
import cors from 'cors';
import 'dotenv/config'
import router from './routes/routes';
const app = express();

app.use(express.json())
app.use(router)
app.use(cors())
const PORT = process.env.PORT || 3000;

// Ensure express can serve static files if you want to access uploaded files later
app.use(express.static(path.join(__dirname, '..', 'public')));

process.on('SIGUSR2', () => {
  console.log("SIGUSR2 received");
  const fileName = v8.writeHeapSnapshot()
  console.error(`Created headdump file ${fileName}`)
})

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
