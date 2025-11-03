import express from "express";
import dotenv from "dotenv";
import influencersRoute from '../prova 2/src/routes/influencersRoute.js'

const app = express();

app.use(express.json());

dotenv.config();
const serverPort = process.env.PORT || 3001;

app.get('/', (req, res) => {
  res.send("servidor aberto...");
});

app.use('/influencers', influencersRoute);

app.listen(serverPort, () => {
  console.log(` Servidor dos influencers foi iniciado em: http://localhost:${serverPort}`);
});