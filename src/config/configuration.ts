const dotenv = require('dotenv');
dotenv.config();

export default () => ({
  port: Number(process.env.PORT ?? 3000),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  databaseUrl: process.env.DATABASE_URL ?? '',
  jwtSecret: process.env.JWT_SECRET ?? '',
});

export class Configuration {
  public static get port(): number {
    return Number(process.env.PORT ?? 3000);
  }

  public static get nodeEnv(): string {
    return process.env.NODE_ENV ?? 'development';
  }

  public static get databaseUrl(): string {
    return process.env.DATABASE_URL ?? '';
  }

  public static get jwtSecret(): string {
    return process.env.JWT_SECRET ?? '';
  }
}