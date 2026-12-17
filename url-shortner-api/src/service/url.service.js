import { nanoid } from "nanoid";
import Url from "../model/url.model.js";
import { ConflictError, ExpiredError } from "../error/app.error.js";

const maxAttempts = 5;
const codeLength = 7;


export async function createShortUrl(originalUrl, alias, expiresAt) {
  if (alias) {
    return createWithAlias(originalUrl, alias, expiresAt);
  }
  return createWithRandomCode(originalUrl, expiresAt);
}

async function createWithAlias(originalUrl, alias, expiresAt) {
  const data = new Url({ originalUrl, shortCode: alias, expiresAt });

  try {
    await data.save();
    return data;
  } catch (error) {
    if (error.code === 11000) {
      throw new ConflictError("Alias already exists");
    }
    throw error;
  }
}

async function createWithRandomCode(originalUrl, expiresAt) {
  for (let i = 0; i < maxAttempts; i++) {
    const data = new Url({
      originalUrl,
      shortCode: nanoid(codeLength),
      expiresAt,
    });

    try {
      await data.save();
      return data;
    } catch (error) {
      if (error.code !== 11000) {
        throw error;
      }
    }
  }

  throw new Error("Could not generate a unique short code");
}
 

export async function resolveShortCode (shortCode){
  const url = await Url.findOneAndUpdate({
    shortCode,$or:[
       {expiresAt:{$gte: new Date ()}},
       {expiresAt: {$exists: false}}
      ]
    }, {
      $inc: {clickCount: 1}
  });

  if(url){
    return url.originalUrl;
  }

  const existingCheck = await Url.findOne({shortCode});
  if (existingCheck) {
    throw new ExpiredError("Link has expired"); 
  }
  
  return null;
}

 