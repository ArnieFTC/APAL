import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Loading } from '../components/ui';
import { press } from '../components/press';
import { useI18n } from '../i18n';
import { useLearner } from '../learner';
import { href } from '../router';
import { auth } from '../firebase';
import { getStudentName } from '../store/progressStore';
import {
  MAX_MESSAGE,
  countReactions,
  deleteMessage,
  markSeen,
  react,
  sendMessage,
  watchMessages,
  type Message,
  type Reaction,
  type Room,
} from '../store/chat';

interface Me {
  uid: string;
  name: string;
  teacher: boolean;
}

/** A student's view of their class chat, or of their private chat with the teacher. */
export function StudentChat({ withTeacher }: { withTeacher: boolean }) {
  const { t } = useI18n();
  const { cls, uid, progress } = useLearner();
  if (!cls || !uid) return null;
  return (
    <ChatRoom
      key={withTeacher ? 'teacher' : 'class'}
      code={cls.code}
      student={withTeacher ? uid : undefined}
      title={withTeacher ? t('messageTeacher') : t('chat')}
      me={{ uid, name: progress.name, teacher: false }}
      off={!withTeacher && cls.chatOff === true}
      back={{ to: '/', label: t('backToSkills') }}
    />
  );
}

/** The teacher's view: the class chat, plus deleting anyone's message, or a private chat with one student. */
export function TeacherChat({ code, student }: { code: string; student?: string }) {
  const { t } = useI18n();
  const [studentName, setStudentName] = useState('');
  useEffect(() => {
    if (student) getStudentName(code, student).then(setStudentName, console.error);
  }, [code, student]);
  const user = auth.currentUser;
  if (!user) return <Loading />;
  const name = user.displayName?.split(' ')[0] || t('teacherLabel');
  return (
    <ChatRoom
      code={code}
      student={student}
      title={student ? t('chatWith', { name: studentName }) : t('chat')}
      me={{ uid: user.uid, name, teacher: true }}
      off={false}
      back={{ to: `/class/${code}`, label: t('back') }}
    />
  );
}

function ChatRoom(props: {
  code: string;
  /** Set for a private chat: the student it belongs to. */
  student?: string;
  title: string;
  me: Me;
  off: boolean;
  back: { to: string; label: string };
}) {
  const { code, student, title, me, off, back } = props;
  const { t } = useI18n();
  const room = useMemo<Room>(() => ({ code, student }), [code, student]);
  const [rows, setRows] = useState<Message[] | null>(null);
  const [blocked, setBlocked] = useState(off);
  const [draft, setDraft] = useState('');
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (off) return;
    return watchMessages(room, setRows, () => setBlocked(true));
  }, [room, off]);

  // Keep the newest message in view, and remember what's been seen for the "new" dot.
  const newest = rows?.at(-1);
  useEffect(() => {
    if (!newest) return;
    end.current?.scrollIntoView({ block: 'end' });
    markSeen(room, me.uid, newest.at);
  }, [newest?.id, newest?.at, room, me.uid]);

  function send(e?: FormEvent) {
    e?.preventDefault();
    if (!draft.trim()) return;
    sendMessage(room, me, draft);
    setDraft('');
  }

  return (
    <main className="page narrow chat-page">
      <a className="back" href={href(back.to)}>
        ← {back.label}
      </a>
      <h1>{title}</h1>
      {blocked ? (
        <p className="card muted">{student ? t('errGeneric') : t('chatOffNote')}</p>
      ) : !rows ? (
        <Loading />
      ) : (
        <>
          <p className="muted small">{!student ? t('chatRules') : me.teacher ? t('privateNoteTeacher') : t('privateNoteStudent')}</p>
          <div className="chat-list">
            {rows.length === 0 && <p className="muted chat-empty">{t('chatEmpty')}</p>}
            {rows.map((m) => (
              <Bubble key={m.id} m={m} me={me} room={room} />
            ))}
            <div ref={end} />
          </div>
          <form className="chat-compose" onSubmit={send}>
            <textarea
              value={draft}
              maxLength={MAX_MESSAGE}
              rows={2}
              placeholder={t('chatPlaceholder')}
              aria-label={t('chatPlaceholder')}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) send(e);
              }}
            />
            <button type="submit" className="button primary" disabled={!draft.trim()}>
              {t('send')}
            </button>
          </form>
        </>
      )}
    </main>
  );
}

function Bubble({ m, me, room }: { m: Message; me: Me; room: Room }) {
  const { t } = useI18n();
  const mine = m.uid === me.uid;
  const { up, down } = countReactions(m);
  const my = m.reactions[me.uid];
  // Private messages stay, so there is always a record of what was said.
  const canDelete = !room.student && (mine || me.teacher);

  const reactButton = (r: Reaction, emoji: string, n: number, label: string) => (
    <button
      type="button"
      className={my === r ? 'react on' : 'react'}
      aria-pressed={my === r}
      aria-label={label}
      {...press(() => react(room, m, me.uid, r))}
    >
      {emoji} {n > 0 && <span>{n}</span>}
    </button>
  );

  return (
    <div className={`msg${mine ? ' mine' : ''}${m.teacher ? ' from-teacher' : ''}`}>
      <div className="msg-head">
        <strong>{mine ? t('you') : m.name}</strong>
        {m.teacher && <span className="msg-tag">{t('teacherLabel')}</span>}
        <span className="muted">{m.pending ? t('chatSending') : timeOf(m.at)}</span>
      </div>
      <div className="msg-text">{m.text}</div>
      <div className="msg-actions">
        {reactButton('up', '👍', up, t('likeLabel'))}
        {reactButton('down', '👎', down, t('dislikeLabel'))}
        {canDelete && (
          <button type="button" className="link-button" onClick={() => confirm(t('confirmDeleteMsg')) && deleteMessage(room.code, m.id)}>
            {t('deleteMsg')}
          </button>
        )}
      </div>
    </div>
  );
}

function timeOf(ms: number): string {
  const d = new Date(ms);
  const time = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  return d.toDateString() === new Date().toDateString() ? time : `${d.toLocaleDateString([], { day: 'numeric', month: 'short' })}, ${time}`;
}
