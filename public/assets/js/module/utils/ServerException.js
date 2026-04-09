/**
 * Clase para identificar errores como retornados del servidor.
 * @author ariel.teruel@unah.hn
 * @version 1.0
 * @date 2024/03/30
 * @since 2024/03/30
 */

class ServerException extends Error {
    
    constructor(message) {
        super(message);
        this.name = this.constructor.name;            
    }
}

export {ServerException};