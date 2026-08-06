import dotenv from "dotenv";

dotenv.config();

export const server = {
  port: process.env.APP_PORT || 3000,
  isProduction: !!process.env.VERCEL  //Vercel inyecta esta variable AUTOMATICAMENTE
}