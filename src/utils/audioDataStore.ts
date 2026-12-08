import { TimelineBlueprint } from "../data/timelineBlueprint";

export interface SavedAudioDataRecord {
  id: string;
  name: string;
  fileName: string;
  fileSizeBytes: number;
  mimeType: string;
  durationSec: number;
  savedAtIso: string;
  audioBlob: Blob;
  blueprint: TimelineBlueprint;
}

export type SavedAudioDataSummary = Omit<SavedAudioDataRecord, "audioBlob">;

const DB_NAME = "siam_civic_studio_data";
const DB_VERSION = 1;
const STORE_NAME = "audio_blueprints";
const ACTIVE_KEY_STORAGE = "siam_civic_active_audio_data_id";

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("เบราว์เซอร์นี้ไม่รองรับการจัดเก็บข้อมูล IndexedDB"));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error || new Error("ไม่สามารถเปิดคลังข้อมูลในเบราว์เซอร์ได้"));
  });
}

export async function saveAudioBlueprintData(
  record: SavedAudioDataRecord
): Promise<void> {
  const db = await openDatabase();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    store.put(record);
    tx.oncomplete = () => resolve();
    tx.onerror = () =>
      reject(tx.error || new Error("บันทึกไฟล์เสียงเป็น Data ไม่สำเร็จ"));
  });
  try {
    localStorage.setItem(ACTIVE_KEY_STORAGE, record.id);
  } catch {
    // Ignore storage quota errors for active pointer
  }
}

export async function listSavedAudioData(): Promise<SavedAudioDataSummary[]> {
  const db = await openDatabase();
  const records = await new Promise<SavedAudioDataRecord[]>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME);
    const req = store.getAll();
    req.onsuccess = () => resolve((req.result as SavedAudioDataRecord[]) || []);
    req.onerror = () =>
      reject(req.error || new Error("ไม่สามารถอ่านรายการ Data ที่บันทึกไว้ได้"));
  });

  return records
    .map(({ audioBlob: _blob, ...summary }) => summary)
    .sort((a, b) => b.savedAtIso.localeCompare(a.savedAtIso));
}

export async function loadSavedAudioDataById(
  id: string
): Promise<SavedAudioDataRecord | null> {
  const db = await openDatabase();
  return new Promise<SavedAudioDataRecord | null>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME);
    const req = store.get(id);
    req.onsuccess = () =>
      resolve((req.result as SavedAudioDataRecord | undefined) || null);
    req.onerror = () =>
      reject(req.error || new Error("ไม่สามารถโหลด Data ที่เลือกได้"));
  });
}

export async function deleteSavedAudioData(id: string): Promise<void> {
  const db = await openDatabase();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    store.delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () =>
      reject(tx.error || new Error("ไม่สามารถลบ Data ที่บันทึกไว้ได้"));
  });
  try {
    if (localStorage.getItem(ACTIVE_KEY_STORAGE) === id) {
      localStorage.removeItem(ACTIVE_KEY_STORAGE);
    }
  } catch {
    // Ignore localStorage access issues
  }
}

export function getLastActiveAudioDataId(): string | null {
  try {
    return localStorage.getItem(ACTIVE_KEY_STORAGE);
  } catch {
    return null;
  }
}

export function setLastActiveAudioDataId(id: string | null): void {
  try {
    if (id) {
      localStorage.setItem(ACTIVE_KEY_STORAGE, id);
    } else {
      localStorage.removeItem(ACTIVE_KEY_STORAGE);
    }
  } catch {
    // Ignore localStorage access issues
  }
}
