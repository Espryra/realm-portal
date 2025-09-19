import * as fs from "fs";
import type { Sources } from "../types/fileManager";

export default class FileManager {
  public static Read<T>(path: Sources | string): T {
    const data = fs.readFileSync(path);

    return JSON.parse(data.toString()) as T;
  }
  public static Write<T>(path: Sources | string, data: Partial<T>): void {
    fs.writeFileSync(path, JSON.stringify(data));
  }
}
