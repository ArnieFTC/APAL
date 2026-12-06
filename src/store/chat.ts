import {
  addDoc,
  collection,
  deleteDoc,
  deleteField,
  doc,
  limitToLast,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  type Timestamp,
} from 'firebase/firestore';
import { db } from '../firebase';

/**
 * Class chat: classes/{code}/messages/{id}.
 * Everyone in the class sees every message. Each person can give one 👍 or 👎 per message.
 * The teacher can delete any message and turn the chat off for students (class doc: chatOff).
 */

export type Reaction = 'up' | 'down';
export const MAX_MESSAGE = 500;
const SHOWN = 150;

export interface Message {
  id: string;
  uid: string;
  name: string;
  teacher: boolean;
  text: string;
  /** Milliseconds; an estimate until the server has it. */
  at: number;
  /** Still waiting to reach the server (offline or slow internet). */
  pending: boolean;
  reactions: Record<string, Reaction>;
}

const messages = (code: string) => collection(db, 'classes', code, 'messages');

export function watchMessages(code: string, onChange: (rows: Message[]) => void, onError?: () => void): () => void {
  return onSnapshot(
    query(messages(code), orderBy('at'), limitToLast(SHOWN)),
    { includeMetadataChanges: true },
    (snap) =>
      onChange(
        snap.docs.map((d) => {
          const data = d.data({ serverTimestamps: 'estimate' });
          return {
            id: d.id,
            uid: String(data.uid ?? ''),
            name: String(data.name ?? ''),
            teacher: data.teacher === true,
            text: String(data.text ?? ''),
            at: (data.at as Timestamp | null)?.toMillis?.() ?? Date.now(),
            pending: d.metadata.hasPendingWrites,
            reactions: (data.reactions ?? {}) as Record<string, Reaction>,
          };
        }),
      ),
    (e) => {
      console.error(e);
      onError?.();
    },
  );
}

/** Fire-and-forget, so it queues while offline and sends when the internet comes back. */
export function sendMessage(code: string, from: { uid: string; name: string; teacher: boolean }, text: string): void {
  const clean = text.trim().slice(0, MAX_MESSAGE);
  if (!clean) return;
  addDoc(messages(code), { ...from, text: clean, at: serverTimestamp(), reactions: {} }).catch(console.error);
}

/** Tapping your current reaction again takes it back. */
export function react(code: string, msg: Message, uid: string, r: Reaction): void {
  const value = msg.reactions[uid] === r ? deleteField() : r;
  updateDoc(doc(messages(code), msg.id), { [`reactions.${uid}`]: value }).catch(console.error);
}

export function deleteMessage(code: string, id: string): void {
  deleteDoc(doc(messages(code), id)).catch(console.error);
}

export const setChatOff = (code: string, off: boolean) => updateDoc(doc(db, 'classes', code), { chatOff: off });

export const countReactions = (m: Message) => {
  const all = Object.values(m.reactions);
  return { up: all.filter((r) => r === 'up').length, down: all.filter((r) => r === 'down').length };
};

// ---------- "new messages" dot ----------

const seenKey = (code: string, uid: string) => `apal-chat-seen-${code}-${uid}`;
export const markSeen = (code: string, uid: string, at: number) => localStorage.setItem(seenKey(code, uid), String(at));
export const lastSeen = (code: string, uid: string) => Number(localStorage.getItem(seenKey(code, uid)) ?? 0);

/** True when someone else has posted since this person last opened the chat. */
export function watchUnread(code: string, uid: string, onChange: (unread: boolean) => void): () => void {
  return onSnapshot(
    query(messages(code), orderBy('at'), limitToLast(1)),
    (snap) => {
      const d = snap.docs[0];
      if (!d) return onChange(false);
      const data = d.data({ serverTimestamps: 'estimate' });
      const at = (data.at as Timestamp | null)?.toMillis?.() ?? 0;
      onChange(data.uid !== uid && at > lastSeen(code, uid));
    },
    () => onChange(false),
  );
}
