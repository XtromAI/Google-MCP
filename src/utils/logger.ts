import fs from 'fs';
import path from 'path';

const LOG_FILE = path.join(process.cwd(), 'logs', 'server.log');

export enum LogLevel {
  DEBUG = 'DEBUG',
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
}

export class Logger {
  private static ensureLogDir() {
    const dir = path.dirname(LOG_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  }

  private static write(level: LogLevel, message: string, meta?: any) {
    this.ensureLogDir();
    const timestamp = new Date().toISOString();
    const metaStr = meta ? ` ${JSON.stringify(meta)}` : '';
    const logLine = `[${timestamp}] [${level}] ${message}${metaStr}\n`;
    
    fs.appendFileSync(LOG_FILE, logLine);
  }

  static debug(message: string, meta?: any) {
    this.write(LogLevel.DEBUG, message, meta);
  }

  static info(message: string, meta?: any) {
    this.write(LogLevel.INFO, message, meta);
  }

  static warn(message: string, meta?: any) {
    this.write(LogLevel.WARN, message, meta);
  }

  static error(message: string, meta?: any) {
    this.write(LogLevel.ERROR, message, meta);
  }
}
