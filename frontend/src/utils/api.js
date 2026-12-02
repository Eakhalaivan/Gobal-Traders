import { STORAGE_KEYS, addRecord, readStorage, writeStorage } from "./storage";

/**
 * Pure frontend storage utilities (no external REST/backend API calls).
 */
export function submitTradeEnquiry(collectionKey, payload) {
  const targetKey = collectionKey || STORAGE_KEYS.CONTACT_SUBMISSIONS;
  return addRecord(targetKey, payload);
}

export function getSavedEnquiries(collectionKey) {
  return readStorage(collectionKey, []);
}

export function saveAttachmentMetadata(file) {
  if (!file) return "No attachment";
  const record = { name: file.name, sizeKb: Math.round(file.size / 1024), type: file.type };
  const list = readStorage(STORAGE_KEYS.ADMIN_LOGS, []);
  writeStorage(STORAGE_KEYS.ADMIN_LOGS, [
    { id: `file-${Date.now()}`, action: "Attachment Selected", detail: `${file.name} (${record.sizeKb} KB)`, createdAt: new Date().toISOString() },
    ...list.slice(0, 30),
  ]);
  return `${record.name} (${record.sizeKb} KB, stored locally)`;
}
