const parseList = (value = ''): string[] =>
  value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

const corsOrigins = parseList(process.env.CORS_ORIGIN);

if (process.env.NODE_ENV === 'production' && corsOrigins.length === 0) {
  throw new Error('CORS_ORIGIN é obrigatório em produção');
}

const required = (name: string): string => {
  const value = process.env[name];
  if (!value) throw new Error(`Variável de ambiente ${name} é obrigatória`);
  return value;
};

// Em hospedagens como o Render a conexão chega pronta em DATABASE_URL;
// localmente usamos as variáveis DB_* separadas.
interface DbConfig {
  host: string;
  port: number;
  name: string;
  user: string;
  password: string;
}

const parseDatabaseUrl = (url: string): DbConfig => {
  const parsed = new URL(url);
  return {
    host: parsed.hostname,
    port: Number(parsed.port) || 5432,
    name: decodeURIComponent(parsed.pathname.slice(1)),
    user: decodeURIComponent(parsed.username),
    password: decodeURIComponent(parsed.password),
  };
};

const db: DbConfig = process.env.DATABASE_URL
  ? parseDatabaseUrl(process.env.DATABASE_URL)
  : {
      host: required('DB_HOST'),
      port: Number(process.env.DB_PORT) || 5432,
      name: required('DB_NAME'),
      user: required('DB_USER'),
      password: required('DB_PASSWORD'),
    };

export const env = {
  // O Render injeta PORT; APP_PORT continua valendo para rodar local.
  port: Number(process.env.PORT || process.env.APP_PORT) || 3001,
  corsOrigins,
  db: { ...db, ssl: process.env.DB_SSL === 'true' },
};
