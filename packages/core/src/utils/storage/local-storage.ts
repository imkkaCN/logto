import { createReadStream } from 'node:fs';
import { mkdir, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';

import type { Storage } from './types.js';

const contentTypes: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
};

/**
 * GeekAuth: local filesystem storage provider for self-hosted deployments, so custom sign-in
 * UI assets can live on a mounted volume instead of a cloud bucket.
 */
export const buildLocalStorage = (rootPath: string): Storage => {
  const root = path.resolve(rootPath);

  const resolveObjectPath = (objectKey: string) => {
    const resolved = path.resolve(root, `.${path.posix.sep}${objectKey.replaceAll('\\', '/')}`);

    if (resolved !== root && !resolved.startsWith(`${root}${path.sep}`)) {
      throw new Error(`Invalid object key: ${objectKey}`);
    }

    return resolved;
  };

  return {
    uploadFile: async (data, objectKey, options) => {
      const filePath = resolveObjectPath(objectKey);
      await mkdir(path.dirname(filePath), { recursive: true });
      await writeFile(filePath, data);

      return { url: options?.publicUrl ? `${options.publicUrl}/${objectKey}` : objectKey };
    },
    downloadFile: async (objectKey, offset, count) => {
      const filePath = resolveObjectPath(objectKey);
      const { size } = await stat(filePath);
      const start = offset ?? 0;
      const end = count === undefined ? undefined : start + count - 1;
      const contentLength = count === undefined ? size - start : Math.min(count, size - start);

      return {
        contentLength,
        contentType: contentTypes[path.extname(filePath).toLowerCase()],
        readableStreamBody: createReadStream(filePath, { start, end }),
      };
    },
    isFileExisted: async (objectKey) => {
      try {
        const stats = await stat(resolveObjectPath(objectKey));
        return stats.isFile();
      } catch {
        return false;
      }
    },
    getFileProperties: async (objectKey) => {
      const { size } = await stat(resolveObjectPath(objectKey));
      return { contentLength: size };
    },
  };
};
