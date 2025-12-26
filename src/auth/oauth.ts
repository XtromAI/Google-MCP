import fs from 'fs';
import { google } from 'googleapis';
import { OAuth2Client } from 'google-auth-library';
import readline from 'readline';
import { config } from '../config/env.js';
import { Logger } from '../utils/logger.js';

const SCOPES = ['https://www.googleapis.com/auth/tasks'];

export class GoogleAuth {
  private client: OAuth2Client | null = null;

  async getClient(): Promise<OAuth2Client> {
    if (this.client) return this.client;

    const { client_secret, client_id, redirect_uris } = await this.loadCredentials();
    this.client = new google.auth.OAuth2(client_id, client_secret, redirect_uris[0]);

    try {
      const token = await this.loadToken();
      this.client.setCredentials(token);
      Logger.info('Loaded existing credentials');
    } catch (error) {
      Logger.info('No valid token found, starting new auth flow');
      await this.getNewToken(this.client);
    }

    return this.client;
  }

  private async loadCredentials() {
    try {
      const content = fs.readFileSync(config.google.clientSecretPath, 'utf-8');
      const keys = JSON.parse(content);
      const key = keys.installed || keys.web;
      if (!key) throw new Error('Invalid client_secret.json format');
      return key;
    } catch (error) {
      Logger.error('Error loading client_secret.json', error);
      throw new Error('Could not load client_secret.json. Please ensure it exists.');
    }
  }

  private async loadToken() {
    const content = fs.readFileSync(config.google.tokenPath, 'utf-8');
    return JSON.parse(content);
  }

  private async getNewToken(client: OAuth2Client): Promise<void> {
    const authUrl = client.generateAuthUrl({
      access_type: 'offline',
      scope: SCOPES,
    });

    console.error('Authorize this app by visiting this url:', authUrl);
    console.error('Enter the code from that page here: ');

    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stderr,
    });

    return new Promise((resolve, reject) => {
      rl.question('', async (code) => {
        rl.close();
        try {
          const { tokens } = await client.getToken(code);
          client.setCredentials(tokens);
          fs.writeFileSync(config.google.tokenPath, JSON.stringify(tokens));
          Logger.info('Token stored to ' + config.google.tokenPath);
          resolve();
        } catch (error) {
          Logger.error('Error retrieving access token', error);
          reject(error);
        }
      });
    });
  }
}
