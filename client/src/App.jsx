// ...imports
import Landing from './pages/Landing';

function Shell({ children }: { children: React.ReactNode }) { /* unchanged */ }

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Shell><Login /></Shell>} />
      <Route path="/register" element={<Shell><Register /></Shell>} />
      <Route path="/app" element={<Shell><Dashboard /></Shell>} />
      <Route path="/team/:teamId" element={<Shell><TeamPage /></Shell>} />
      <Route path="/workspace/:workspaceId/*" element={<Shell><WorkspacePage /></Shell>} />
    </Routes>
  );
}
