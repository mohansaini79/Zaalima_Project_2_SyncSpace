import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { filesApi } from '../api/files';

export default function FilesView() {
  const { workspaceId } = useParams();
  const [files, setFiles] = useState<any[]>([]);
  useEffect(() => { if(workspaceId) filesApi.list(workspaceId).then(setFiles); }, [workspaceId]);

  const upload = async (e:any) => {
    if (!workspaceId) return;
    const f = e.target.files?.[0]; if (!f) return;
    const up = await filesApi.upload(workspaceId, f);
    setFiles([up, ...files]);
  };

  return (
    <div className="space-y-3">
      <div className="card p-4 flex items-center gap-3">
        <input type="file" onChange={upload} className="file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-primary/80 file:text-white hover:file:bg-primary" />
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {files.map(f => (
          <div key={f._id} className="card p-4">
            <div className="font-semibold">{f.name}</div>
            <div className="text-sm text-gray-400">{f.mime} • {(f.size/1024).toFixed(1)} KB</div>
            <div className="text-sm mt-2">Versions: {f.versions?.length||1}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
