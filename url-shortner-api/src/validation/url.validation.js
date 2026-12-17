import { ValidationError } from "../error/app.error.js";

const RESERVED_WORDS = ["urls"];
const ALIAS_PATTERN = /^[a-zA-Z0-9_-]+$/;


export function urlValidator(originalUrl){
  if(typeof originalUrl !== "string" || !originalUrl.trim()){
      throw new ValidationError("A valid url is required");
    }

  const trimmedUrl = originalUrl.trim();
  let url;
  try{
      url = new URL(trimmedUrl);
  } catch(error){
    throw new ValidationError("A valid url is required");
  }

  if (url.protocol !== "http:" && url.protocol !== "https:"){
    throw new ValidationError("Wrong protocol");
  }

  return url;
}


export function aliasValidator(alias){
  if (alias === undefined) {
    return undefined;
  }

  if(typeof alias !== "string" || !alias.trim()){
    throw new ValidationError("A valid alias is required");
  }

  const trimmedAlias = alias.trim();

  if (!ALIAS_PATTERN.test(trimmedAlias)) {
    throw new ValidationError(
      "Alias can only contain letters, digits, hyphens and underscores"
    );
  }

  if (RESERVED_WORDS.includes(trimmedAlias.toLowerCase())) {
    throw new ValidationError("Alias is reserved, cannot be used");
  }

  if (trimmedAlias.length < 3 || trimmedAlias.length > 30){
    throw new ValidationError("Alias should be within 3 - 30 characters");
  }

  return trimmedAlias;
}



export function expiryTimeValidator(expiryInHours){
  if(!expiryInHours){
    return;
  }
  
  if(typeof expiryInHours !== "number"){
    throw new ValidationError("Hours must be a number");
  }

  if(expiryInHours < 1 || expiryInHours > 720 ){
    throw new ValidationError("Must be between an hour to 720 hours");
  }
  

  const expiresAt = Date.now() + (expiryInHours * 3600000);
  
  return new Date (expiresAt).toISOString();
}

