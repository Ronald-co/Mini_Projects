import "dotenv/config";

export const ENV = {
PORT: process.env.PORT || 4545,
MONGO_URI: process.env.MONGO_URI,
BASE_URL: process.env.BASE_URL?.trim().replace(/\/+$/, "")
}

const REQUIRED = ["MONGO_URI", "BASE_URL"];

export function envCheck(){
  const missing = REQUIRED.filter((key) =>!ENV[key]);

  if(missing.length > 0){
    throw new Error(`Missing required env variables: ${missing.join(",")}`);
  }
}