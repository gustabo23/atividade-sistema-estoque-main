import 'dotenv/config';
import type { Options } from 'sequelize';
import { env } from '../../config/env';

const config: Options = {
  username: env.db.user,
  password: env.db.password,
  database: env.db.name,
  host: env.db.host,
  port: env.db.port,
  dialect: 'postgres',
  ...(env.db.ssl && { dialectOptions: { ssl: { require: true, rejectUnauthorized: false } } }),
  define: { underscored: true },
};

export = config;
