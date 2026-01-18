import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { chatApi } from '../api/chat';
import { socket } from '../socket';
const DEFAULT_CHANNEL = 'general';

export default function ChatView() {
  const { workspaceId } = useParams();
  const [messages, setMessages] = useState<any[]>([]);
  const [text, setText] = useState('');

  useEffect(() => {
    if (!workspaceId) return;
    chatApi.messages(workspaceId, DEFAULT_CHANNEL).then(setMessages);
    socket.emit('join', { rooms: [`channel:${DEFAULT_CHANNEL}`] });
    const onMsg = (m:any) => setMessages(ms => [...ms, m]);
    socket.on('chat:message', onMsg);
    return () => socket.off('chat:message', onMsg);
  }, [workspaceId]);

  const send = () => {
    if (!text.trim()) return;
    socket.emit('chat:message', { workspaceId, channelId: DEFAULT_CHANNEL, text });
    setText('');
  };

  return (
    <div className="card p-4 h-[70vh] flex flex-col">
      <div className="flex-1 overflow-auto space-y-2 pr-1">
        {messages.map(m => (<div key={m._id} className="bg-white/10 p-2 rounded-lg">{m.text}</div>))}
      </div>
      <div className="mt-3 flex gap-2">
        <input className="input flex-1" value={text} onChange={e=>setText(e.target.value)} placeholder="Type a message..." />
        <button className="btn" onClick={send}>Send</button>
      </div>
    </div>
  );
}
