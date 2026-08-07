import express from "express";
import { fileURLToPath } from "url";
import path from "path";
import { server } from "./config";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let cacheApp = null;

const setupApp = async () => {
  if (cacheApp) return cacheApp;

  const app = express();

  //Le digo a express que confie en el proxy (Vercel)
  if(server.isProduction) app.set("trust proxy", 1);

  //Configuracion PUG (motor de vistas)
  app.set("view engine", "pug");
  app.set("views", path.join(__dirname, "views"));

  //Middlewares Generales
  app.use(express.urlencoded({extended: true}));  //Permite procesar formularios html
  app.use(express.json());  //Interpretar peticiones JSON
  app.use(express.static(path.join(__dirname, "..", "public")));

  //Rutas de la aplicacion

  //Manejo de Errores (rutas no encontradas)

  //Middleware Global de Manejo de Errores

  cacheApp = app;
  return app;
}

export default setupApp;