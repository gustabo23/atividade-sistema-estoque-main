import 'dotenv/config';
import type { Options } from 'sequelize';
import { env } from '../../config/env';

// seederStorage: o sequelize-cli registra os seeders já executados (tabela SequelizeData),
// então `db:seed:all` pode rodar a cada deploy sem duplicar os dados.
const config: Options & { seederStorage: string } = {
  seederStorage: 'sequelize',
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
