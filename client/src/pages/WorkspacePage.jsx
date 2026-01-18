// ...imports
import WorkspaceSettings from './WorkspaceSettings';

export default function WorkspacePage() {
  // ...existing
  return (
    <div className="space-y-4">
      <div className="card p-2">
        <div className="tabs">
          <NavLink to="" end className={({isActive})=>`tab ${isActive?'tab-active':''}`}>Board</NavLink>
          <NavLink to="docs" className={({isActive})=>`tab ${isActive?'tab-active':''}`}>Docs</NavLink>
          <NavLink to="chat" className={({isActive})=>`tab ${isActive?'tab-active':''}`}>Chat</NavLink>
          <NavLink to="files" className={({isActive})=>`tab ${isActive?'tab-active':''}`}>Files</NavLink>
          <NavLink to="settings" className={({isActive})=>`tab ${isActive?'tab-active':''}`}>Settings</NavLink>
        </div>
      </div>
      <Routes>
        <Route index element={<BoardView />} />
        <Route path="docs" element={<DocsView />} />
        <Route path="chat" element={<ChatView />} />
        <Route path="files" element={<FilesView />} />
        <Route path="settings" element={<WorkspaceSettings />} />
      </Routes>
    </div>
  );
}
