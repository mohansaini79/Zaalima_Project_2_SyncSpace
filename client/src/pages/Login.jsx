import { useState } from 'react';
import { authApi } from '../api/auth';

export default function Login() {
  const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const onSubmit = async (e:any)=>{ e.preventDefault(); await authApi.login({ email, password }); location.href='/app'; };
  return (
    <div className="grid place-items-center py-16">
      <div className="card p-8 w-full max-w-md space-y-4">
        <div className="h1">Welcome back</div>
        <form onSubmit={onSubmit} className="space-y-3">
          <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input className="input" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          <button className="btn w-full">Sign in</button>
        </form>
      </div>
    </div>
  );
}
