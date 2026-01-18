import { useEffect, useState } from 'react';

export default function MemberManager({ teamId }: { teamId: string }) {
  const [members, setMembers] = useState<any[]>([]);
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'member'|'admin'>('member');

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/teams`, { credentials: 'include' })
      .then(r=>r.json()).then((teams) => {
        const t = teams.find((x:any)=>x._id===teamId);
        setMembers(t?.members || []);
      });
  }, [teamId]);

  const invite = async () => {
    if (!email.trim()) return;
    // In a real app, look up userId by email via an admin screen
    alert('For demo: add userId via backend or use existing users.');
  };

  return (
    <div className="card p-4 space-y-3">
      <div className="h2">Members</div>
      <div className="flex gap-2">
        <input className="input flex-1" placeholder="Invite by email" value={email} onChange={e=>setEmail(e.target.value)} />
        <select className="input max-w-32" value={role} onChange={e=>setRole(e.target.value as any)}>
          <option value="member">Member</option>
          <option value="admin">Admin</option>
        </select>
        <button className="btn" onClick={invite}>Invite</button>
      </div>
      <div className="space-y-2">
        {members.map((m:any)=>(
          <div key={m.userId} className="flex items-center justify-between p-2 rounded bg-white/5">
            <div className="flex items-center gap-2">
              <div className="size-8 rounded-full bg-white/10" />
              <div className="text-sm">{m.userId}</div>
            </div>
            <div className="text-xs px-2 py-1 rounded bg-white/10">{m.role}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
