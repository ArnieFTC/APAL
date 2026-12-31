import {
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
  writeBatch,
  type Timestamp,
} from 'firebase/firestore';
import { db } from '../firebase';

/**
 * Class chat: classes/{code}/messages/{id}.
 * Everyone in the class sees every message. Each person can give one 👍 or 👎 per message.
 * The teacher can delete any message and turn the chat off for students (class doc: chatOff).
 *
 * Private chat between the teacher and one student: classes/{code}/chats/{studentUid}/messages/{id}.
 * Only those two can read it, and nothing in it can be deleted, so there is always a record.
 * classes/{code}/chats/{studentUid} says when the last message was and who sent it, for the "new" dots.
 */

/** The class chat, or with `student`, the private chat between that student and the teacher. */
export interface Room {
  code: string;
  student?: string;
}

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

const thread = (code: string, student: string) => doc(db, 'classes', code, 'chats', student);
const messages = ({ code, student }: Room) => (student ? collection(thread(code, student), 'messages') : collection(db, 'classes', code, 'messages'));

export function watchMessages(room: Room, onChange: (rows: Message[]) => void, onError?: () => void): () => void {
  return onSnapshot(
    query(messages(room), orderBy('at'), limitToLast(SHOWN)),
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
export function sendMessage(room: Room, from: { uid: string; name: string; teacher: boolean }, text: string): void {
  const clean = text.trim().slice(0, MAX_MESSAGE);
  if (!clean) return;
  const batch = writeBatch(db);
  batch.set(doc(messages(room)), { ...from, text: clean, at: serverTimestamp(), reactions: {} });
  if (room.student) batch.set(thread(room.code, room.student), { at: serverTimestamp(), by: from.uid });
  batch.commit().catch(console.error);
}

/** Tapping your current reaction again takes it back. */
export function react(room: Room, msg: Message, uid: string, r: Reaction): void {
  const value = msg.reactions[uid] === r ? deleteField() : r;
  updateDoc(doc(messages(room), msg.id), { [`reactions.${uid}`]: value }).catch(console.error);
}

export function deleteMessage(code: string, id: string): void {
  deleteDoc(doc(messages({ code }), id)).catch(console.error);
}

export const setChatOff = (code: string, off: boolean) => updateDoc(doc(db, 'classes', code), { chatOff: off });

export const countReactions = (m: Message) => {
  const all = Object.values(m.reactions);
  return { up: all.filter((r) => r === 'up').length, down: all.filter((r) => r === 'down').length };
};

// ---------- "new messages" dot ----------

const seenKey = ({ code, student }: Room, uid: string) => `apal-chat-seen-${code}${student ? `-${student}` : ''}-${uid}`;
export const markSeen = (room: Room, uid: string, at: number) => localStorage.setItem(seenKey(room, uid), String(at));
export const lastSeen = (room: Room, uid: string) => Number(localStorage.getItem(seenKey(room, uid)) ?? 0);

/** True when someone else has posted since this person last opened the chat. */
export function watchUnread(room: Room, uid: string, onChange: (unread: boolean) => void): () => void {
  return onSnapshot(
    query(messages(room), orderBy('at'), limitToLast(1)),
    (snap) => {
      const d = snap.docs[0];
      if (!d) return onChange(false);
      const data = d.data({ serverTimestamps: 'estimate' });
      const at = (data.at as Timestamp | null)?.toMillis?.() ?? 0;
      onChange(data.uid !== uid && at > lastSeen(room, uid));
    },
    () => onChange(false),
  );
}

/** For the teacher: which students have sent a private message the teacher hasn't opened yet. */
export function watchPrivateUnread(code: string, uid: string, onChange: (students: Set<string>) => void): () => void {
  return onSnapshot(
    collection(db, 'classes', code, 'chats'),
    (snap) =>
      onChange(
        new Set(
          snap.docs
            .filter((d) => {
              const data = d.data({ serverTimestamps: 'estimate' });
              return data.by !== uid && ((data.at as Timestamp | null)?.toMillis?.() ?? 0) > lastSeen({ code, student: d.id }, uid);
            })
            .map((d) => d.id),
        ),
      ),
    () => onChange(new Set()),
  );
}
