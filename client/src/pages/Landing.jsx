import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="min-h-screen grid place-items-center p-6">
      <div className="max-w-3xl text-center space-y-6">
        <div className="inline-flex items-center gap-3">
          <div className="size-10 rounded-xl bg-primary/80" />
          <div className="text-2xl font-semibold">SyncSpace</div>
        </div>
        <p className="text-gray-300">
          Real‑time tasks, docs, chat, and files in one focused workspace. Designed with a streamlined web‑software UI for teams. 
        </p>
        <div className="flex items-center justify-center gap-3">
          <Link to="/register" className="btn">Get started</Link>
          <Link to="/login" className="btn-ghost">Sign in</Link>
        </div>
        <div className="grid md:grid-cols-3 gap-4 mt-8">
          <div className="card p-4 text-left">
            <div className="font-semibold">Kanban</div>
            <div className="text-sm text-gray-400">Plan sprints and track progress in real‑time.</div>
          </div>
          <div className="card p-4 text-left">
            <div className="font-semibold">Docs</div>
            <div className="text-sm text-gray-400">Collaborate on notes and specs with autosave.</div>
          </div>
          <div className="card p-4 text-left">
            <div className="font-semibold">Chat & Files</div>
            <div className="text-sm text-gray-400">Keep discussion and assets close to work.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
