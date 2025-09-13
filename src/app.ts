import cors from "cors";
import express from "express";
import { health } from "./middleware/health.js";

const app = express();

app.disable("x-powered-by");

app.use(cors({ origin: "*" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/api/v1/health", health);

export { app };
