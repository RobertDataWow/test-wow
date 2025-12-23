export const STORED_FILE_STORAGE_KEY_PREFIX = 'stored_files';
export const STORED_FILE_PUBLIC_STORAGE_KEY_PREFIX = 'stored_files';

export function getStoredFileKey(opts: {
  id: string;
  ownerTable: string;
  isPublic: boolean;
}): string {
  const folder = opts.isPublic
    ? STORED_FILE_PUBLIC_STORAGE_KEY_PREFIX
    : STORED_FILE_STORAGE_KEY_PREFIX;
  return `${folder}/${opts.ownerTable}/${opts.id}`;
}
