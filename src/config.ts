import 'dotenv/config';
import { buildConfig } from './configCore.js';

export * from './configCore.js';
/** Configuration du serveur, lue dans .env / les variables d'environnement */
export const config = buildConfig((k) => process.env[k]);
