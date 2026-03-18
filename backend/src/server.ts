import express from "express";
import cors from "cors";
import routes from "./routes";
import { errorHandler } from "./middleware";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/tasks", routes);

app.use(errorHandler);

app.listen(4000, () => {
  console.log("Server running on http://localhost:4000");
});