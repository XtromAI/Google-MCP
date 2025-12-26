import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

export const config = {
  google: {
    clientSecretPath: process.env.GOOGLE_CLIENT_SECRET_PATH || './client_secret.json',
    tokenPath: process.env.GOOGLE_TOKEN_PATH || './.token.json',
  },
  logging: {
    level: process.env.LOG_LEVEL || 'info',
  },
};
