import { useNavigate, useSearchParams } from 'react-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { joinRoom, type MessageAction, type Room } from 'trystero';
import {
  getMessagesFromDB,
  updateMessagesToDB,
  getNameFromDB,
  updateNameToDB,
} from '@/utils/chatDB';

type NameMap = Record<string, string>;
export interface ChatMessage {
  name: string;
  message: string;
  timestamp: number;
}

const CONFIG = { appId: 'oe.dev' } as const;

function consolidateMessages(messages: ChatMessage[]): ChatMessage[] {
  messages.sort((a, b) => a.timestamp - b.timestamp);

  const uniqueMessages: ChatMessage[] = [];
  const seenMessages = new Set<string>();
  for (const message of messages) {
    const messageKey = `${message.name}|${message.message}|${message.timestamp}`;
    if (!seenMessages.has(messageKey)) {
      seenMessages.add(messageKey);
      uniqueMessages.push(message);
    }
  }
  return uniqueMessages;
}

const nowSeconds = () => Math.floor(Date.now() / 1000);

type RoomMessageChatProps = {
  messages: ChatMessage[];
  currentUserName: string;
  onSendMessage: (message: ChatMessage) => void;
};

const MessageChat = ({ messages, currentUserName, onSendMessage }: RoomMessageChatProps) => {
  const [draft, setDraft] = useState('');

  const send = (text: string) => {
    const msg: ChatMessage = { name: currentUserName, message: text, timestamp: nowSeconds() };
    onSendMessage(msg);
  };

  return (
    <div className="room-chat">
      {messages.map((m, i) => (
        <div
          key={i}
          className={`chat-message ${m.name === currentUserName ? 'current-user-message' : 'other-user-message'}`}
        >
          <span className="chat-name">{m.name}</span>
          <span className="chat-text">{m.message}</span>
          <span className="chat-timestamp">
            {new Date(m.timestamp * 1000).toLocaleTimeString()}
          </span>
        </div>
      ))}
      <div className="chat-input-container">
        <textarea
          className="chat-input"
          placeholder="Type your message here..."
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              if (draft.trim()) {
                send(draft);
                setDraft('');
              }
            }
          }}
        />
        <button
          className="chat-send-button"
          onClick={() => {
            if (draft.trim()) {
              send(draft);
              setDraft('');
            }
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
};

const Chat = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const roomSlug = searchParams.get('room');
  const [roomIdInput, setRoomIdInput] = useState('');
  const [yourName, setYourName] = useState('');
  const [idsToNames, setIdsToNames] = useState<NameMap>({});
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [selfStream, setSelfStream] = useState<MediaStream | null>(null);
  const [selfId, setSelfId] = useState<string | null>(null);

  useEffect(() => {
    if (typeof roomSlug != 'string') return;
    setMessages(getMessagesFromDB(roomSlug));
    const nameFromDB = getNameFromDB(roomSlug);

    if (nameFromDB !== null) {
      setYourName(nameFromDB);
    }
  }, [roomSlug]);

  const room: Room | null = useMemo(
    () => (roomSlug ? joinRoom(CONFIG, roomSlug) : null),
    [roomSlug],
  );

  const nameRef = useRef('');
  useEffect(() => {
    nameRef.current = yourName;
    if (room && yourName) {
      updateNameToDB(roomSlug as string, yourName);
    }
  }, [yourName]);

  const messagesRef = useRef<ChatMessage[]>([]);
  useEffect(() => {
    messagesRef.current = messages;
    if (roomSlug && messages.length > 0) {
      updateMessagesToDB(roomSlug as string, messages);
    }
  }, [messages]);

  // trystero rejects duplicate action names so only create them once per room
  const actionsRef = useRef<{ name: MessageAction<string>; message: MessageAction<string> } | null>(
    null,
  );

  useEffect(() => {
    if (!room) return;

    const name = room.makeAction<string>('name');
    const message = room.makeAction<string>('message');
    actionsRef.current = { name, message };

    const unsubscribers = [
      name.onMessage((n, { peerId }) => setIdsToNames((p) => ({ ...p, [peerId]: n }))),
      message.onMessage((raw) => setMessages((p) => consolidateMessages([...p, JSON.parse(raw)]))),
      room.onPeerJoin(({ peerId }) => {
        setIdsToNames((p) => ({ ...p, [peerId]: 'Unknown' }));
        if (nameRef.current) name.send(nameRef.current, { target: peerId });
        messagesRef.current.forEach((m) => message.send(JSON.stringify(m), { target: peerId }));
      }),
      room.onPeerLeave(({ peerId }) => setIdsToNames(({ [peerId]: _left, ...rest }) => rest)),
    ];

    room.getSelf().then(({ peerId }) => setSelfId(peerId));
    if (nameRef.current) name.send(nameRef.current);

    return () => {
      unsubscribers.forEach((unsubscribe) => unsubscribe());
      actionsRef.current = null;
      void room.leave();
    };
  }, [room]);

  useEffect(() => {
    if (yourName) actionsRef.current?.name.send(yourName);
  }, [room, yourName]);

  useEffect(() => {
    if (selfId) setIdsToNames((p) => ({ ...p, [selfId]: yourName || 'Unknown' }));
  }, [selfId, yourName]);

  const broadcastMessage = (m: ChatMessage) => {
    if (!actionsRef.current) return;
    setMessages((p) => [...p, m]);
    actionsRef.current.message.send(JSON.stringify(m));
  };

  const startVoiceStream = async (r: Room | null) => {
    if (!r) return;
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
    setSelfStream(stream);
  };

  const removeVoiceStream = async (r: Room | null) => {
    if (!r || !selfStream) return;
    r.removeStream(selfStream);
    selfStream.getTracks().forEach((t) => t.stop());
    setSelfStream(null);
  };

  if (!room)
    return (
      <div className="page">
        <h1>Enter a room ID:</h1>
        <input
          type="text"
          placeholder="Room ID"
          value={roomIdInput}
          onChange={(e) => setRoomIdInput(e.target.value)}
        />
        <button onClick={() => roomIdInput && navigate(`/chat?room=${roomIdInput}`)}>
          Join Room
        </button>
      </div>
    );

  return (
    <div className="page">
      <h1>Chat Room: {roomSlug}</h1>

      <input
        placeholder="Enter your name"
        value={yourName}
        onChange={(e) => setYourName(e.target.value)}
      />

      <h2>Peers</h2>
      <ul>
        {Object.entries(idsToNames).map(([id, name]) => (
          <li key={id}>
            {id}: {name || 'Unknown'}
          </li>
        ))}
      </ul>

      <h2>Messages</h2>
      <MessageChat
        messages={messages}
        currentUserName={yourName}
        onSendMessage={broadcastMessage}
      />
    </div>
  );
};

export default Chat;
