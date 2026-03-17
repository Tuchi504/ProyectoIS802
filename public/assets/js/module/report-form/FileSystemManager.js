
class FileSystemManager {

    static async saveFile(directoryName, fileName, content) {

        const root = await navigator.storage.getDirectory();
        const directoryHandle = await root.getDirectoryHandle(directoryName, { create: true });
        const fileHandle = await directoryHandle.getFileHandle(fileName, { create: true });
        const writableStream = await fileHandle.createWritable();
        await writableStream.write(content);
        await writableStream.close();
    }

    static async readFile(directoryName, fileName) {

        const root = await navigator.storage.getDirectory();
        const directoryHandle = await root.getDirectoryHandle(directoryName);
        const fileHandle = await directoryHandle.getFileHandle(fileName);
        const file = await fileHandle.getFile();
        return file;
    }

    static async deleteFile(directoryName, fileName) {

        const root = await navigator.storage.getDirectory();
        const directoryHandle = await root.getDirectoryHandle(directoryName);
        await directoryHandle.removeEntry(fileName);
    }

    static async readAllFiles(directoryName) {

        const root = await navigator.storage.getDirectory();
        const directoryHandle = await root.getDirectoryHandle(directoryName);
        const files = [];
        for await (const entry of directoryHandle.values()) {
            files.push(entry);
        }
        return files;
    }

    static async readAllDirectories() {

        const root = await navigator.storage.getDirectory();
        const directories = [];
        for await (const entry of root.values()) {
            directories.push(entry);
        }
        return directories;
    }

    static async deleteDirectory(directoryName) {

        const root = await navigator.storage.getDirectory();
        await root.removeEntry(directoryName, { recursive: true });
    }
}

export default FileSystemManager;