import { server } from "./src/config.js";
import setupApp from "./src/app.js"

const start = async()=> {
  const app = await setupApp();

  //EN DESARROLLO (CREO PUERTO)
  if (!server.isProduction){
    app.listen(server.port, ()=>{
      console.log(`Servidor corriendo en: http://localhost:${server.port}`);
    });
  }
  
  return app;
}

export default start(); //Exporto y ejecuto la funcion