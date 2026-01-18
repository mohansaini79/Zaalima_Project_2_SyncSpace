import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export default function WorkspaceSettings() {
  const { workspaceId } = useParams();
  const [name, setName] = useState('');
  const [color, setColor] = useState('#7c3aed');
  const [avatar, setAvatar] = useState<File| null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    // Fetch current settings (name, color, avatarUrl)
    fetch(`${import.meta.env.VITE_API_URL}/workspaces/${workspaceId}`, { credentials: 'include' })
      .then(r=>r.json()).then(ws => {
        setName(ws.name || '');
        setColor(ws.color || '#7c3aed');
      });
  }, [workspaceId]);

  const save = async () => {
    if (!workspaceId) return;
    setSaving(true);
    await fetch(`${import.meta.env.VITE_API_URL}/workspaces/${workspaceId}`, {
      method: 'PATCH', credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, color })
    });
    if (avatar) {
      const fd = new FormData();
      fd.append('avatar', avatar);
      await fetch(`${import.meta.env.VITE_API_URL}/workspaces/${workspaceId}/avatar`, {
        method: 'POST', credentials: 'include', body: fd
      });
    }
    setSaving(false);
  };

  return (
    <div className="max-w-2xl space-y-4">
      <div className="h2">Workspace settings</div>
      <div className="card p-5 space-y-3">
        <label className="text-sm">Name</label>
        <input className="input" value={name} onChange={e=>setName(e.target.value)} />
        <label className="text-sm">Brand color</label>
        <input type="color" className="h-10 w-20 rounded" value={color} onChange={e=>setColor(e.target.value)} />
        <label className="text-sm">Avatar</label>
        <input type="file" onChange={e=>setAvatar(e.target.files?.[0]||null)} />
        <div className="pt-2">
          <button className="btn" onClick={save} disabled={saving}>{saving?'Saving...':'Save changes'}</button>
        </div>
      </div>
    </div>
  );
}
