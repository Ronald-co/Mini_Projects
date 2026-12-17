import * as urlService from "../service/url.service.js";
import { ENV } from "../config/env.js";
import { NotFoundError } from "../error/app.error.js";
import * as urlValidator from "../validation/url.validation.js";

export async function createShortUrl(req, res, next){
  const {originalUrl, originalAlias, expiryInHours} = req.body || {};
  const url = urlValidator.urlValidator(originalUrl);
  const alias = urlValidator.aliasValidator(originalAlias);
  const expiresAt = urlValidator.expiryTimeValidator(expiryInHours);

  const data = await urlService.createShortUrl(url, alias, expiresAt);
  const result = {
    originalUrl: url,
    shortLink:`${ENV.BASE_URL}/${data.shortCode}`,
    createdAt: data.createdAt,
    expiresAt
  }

  return res.status(201).json({
    success: true,
    data: result });
}



export async function redirect(req, res, next){
  const {shortCode} = req.params;
  const originalUrl = await urlService.resolveShortCode(shortCode);
  if(!originalUrl){
    throw new NotFoundError("Short link not found");
  }

  return res.redirect(302, originalUrl);
}