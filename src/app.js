import express from "express";
import { fileURLToPath } from "url";
import path from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let cacheApp = null;

const setupApp = async () => {
  if (cacheApp) return cacheApp;

  const app = express();

  cacheApp = app;
  return app;
}

export default setupApp;