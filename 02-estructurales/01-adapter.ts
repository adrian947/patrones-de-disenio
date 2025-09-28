/**
 * ! Patrón Adapter
 *  Permite que objetos con interfaces incompatibles trabajen juntos, también es muy
 *  util para utilizar librerías de terceros en nuestra aplicación sin depender
 *  directamente de ellas.
 *
 * * Es útil cuando se quiere reutilizar una clase que no tiene la interfaz que
 * * necesitamos o cuando queremos crear una capa de abstracción para una librería
 * * de terceros.
 *
 * https://refactoring.guru/es/design-patterns/adapter
 */

import { localLogger } from './adapter-files/local-logger.ts';
import { LoggerAdapter } from './adapter-files/logger-adapter.ts';

const logger = new localLogger('01-adatapter.ts');

logger.writeLog('mensaje normal');
logger.writeError('mensaje error');
logger.writeWarning('mensaje warning');

const loggerAdapter = new LoggerAdapter('01-adatapter.ts');

loggerAdapter.writeLog('mensaje normal');
loggerAdapter.writeError('mensaje error');
loggerAdapter.writeWarning('mensaje warning');
