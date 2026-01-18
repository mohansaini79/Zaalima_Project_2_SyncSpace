// ...imports
import MemberManager from '../components/MemberManager';

export default function TeamPage() {
  // ...existing
  return (
    <div className="space-y-6">
      {/* existing create workspace card */}
      <div className="grid md:grid-cols-3 gap-4">
        {workspaces.map(w => (
          <Link key={w._id} to={`/workspace/${w._id}`} className="card p-5 hover:shadow-glow transition">
            <div className="h2">{w.name}</div>
            <div className="text-sm text-gray-400 mt-1">Tasks, docs, chat, files</div>
          </Link>
        ))}
      </div>
      {teamId ? <MemberManager teamId={teamId} /> : null}
    </div>
  );
}
