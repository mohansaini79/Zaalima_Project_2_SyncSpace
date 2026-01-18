import { useEffect, useState } from 'react';
import { teamApi } from '../api/workspaces';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const [teams, setTeams] = useState<any[]>([]);
  const [name, setName] = useState('');
  useEffect(() => { teamApi.list().then(setTeams); }, []);
  const create = async () => {
    if (!name.trim()) return;
    const t = await teamApi.create(name);
    setTeams([t, ...teams]); setName('');
  };
  return (
    <div className="space-y-4">
      <div className="card p-5 flex items-center gap-3">
        <input className="input" placeholder="New team name" value={name} onChange={e=>setName(e.target.value)} />
        <button className="btn" onClick={create}>Create Team</button>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {teams.map(t => (
          <Link key={t._id} to={`/team/${t._id}`} className="card p-5 hover:shadow-glow transition">
            <div className="h2">{t.name}</div>
            <div className="text-sm text-gray-400 mt-1">Click to open team</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
