/**
 * Clase que se encarga de la gestión de archivos en el navegador. (File System API - OPFS)
 * @author jesus.zepeda@unah.hn
 * @version 1.0
 * @since 2026/03/15
 * @date 2026/03/15
 * @see https://developer.mozilla.org/en-US/docs/Web/API/File_System_API
 */
class FileSystemManager {

    /**
     * Guarda un archivo en el sistema de archivos.
     * @param {string} directoryName Nombre del directorio donde se guardará el archivo.
     * @param {string} fileName Nombre del archivo.
     * @param {string} content Contenido del archivo.
     */
    static async saveFile(directoryName, fileName, content) {

        const root = await navigator.storage.getDirectory();
        const directoryHandle = await root.getDirectoryHandle(directoryName, { create: true });
        const fileHandle = await directoryHandle.getFileHandle(fileName, { create: true });
        const writableStream = await fileHandle.createWritable();
        await writableStream.write(content);
        await writableStream.close();
    }

    /**
     * Lee un archivo del sistema de archivos.
     * @param {string} directoryName Nombre del directorio donde se encuentra el archivo.
     * @param {string} fileName Nombre del archivo.
     * @returns {Promise<File>} El archivo leído.
     */
    static async readFile(directoryName, fileName) {

        const root = await navigator.storage.getDirectory();
        const directoryHandle = await root.getDirectoryHandle(directoryName);
        const fileHandle = await directoryHandle.getFileHandle(fileName);
        const file = await fileHandle.getFile();
        return file;
    }

    /**
     * Elimina un archivo del sistema de archivos.
     * @param {string} directoryName Nombre del directorio donde se encuentra el archivo.
     * @param {string} fileName Nombre del archivo.
     */
    static async deleteFile(directoryName, fileName) {

        const root = await navigator.storage.getDirectory();
        const directoryHandle = await root.getDirectoryHandle(directoryName);
        await directoryHandle.removeEntry(fileName);
    }

    /**
     * Lee todos los archivos de un directorio.
     * @param {string} directoryName Nombre del directorio donde se encuentran los archivos.
     * @returns {Promise<File[]>} Un array de archivos.
     */
    static async readAllFiles(directoryName) {

        const root = await navigator.storage.getDirectory();
        const directoryHandle = await root.getDirectoryHandle(directoryName);
        const files = [];
        for await (const entry of directoryHandle.values()) {
            files.push(entry);
        }
        return files;
    }

    /**
     * Lee todos los directorios del sistema de archivos.
     * @returns {Promise<DirectoryHandle[]>} Un array de directorios.
     */
    static async readAllDirectories() {

        const root = await navigator.storage.getDirectory();
        const directories = [];
        for await (const entry of root.values()) {
            directories.push(entry);
        }
        return directories;
    }

    /**
     * Elimina un directorio del sistema de archivos.
     * @param {string} directoryName Nombre del directorio a eliminar.
     */
    static async deleteDirectory(directoryName) {

        const root = await navigator.storage.getDirectory();
        await root.removeEntry(directoryName, { recursive: true });
    }
}

export default FileSystemManager;