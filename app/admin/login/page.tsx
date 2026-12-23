"use client";
import { useActionState } from "react";
import Image from "next/image";
import { login } from "../actions";
export default function Login() {
  const [st, act, pending] = useActionState(login, null as { error: string } | null);
  return (
    <div className="login">
      <form action={act}>
        <Image src="/brand/logo-full.png" alt="MELVORIN INDUSTRIES" width={200} height={141} style={{ margin: "0 auto 24px", height: 90, width: "auto" }} />
        <h2 style={{ fontSize: 22, textAlign: "center", marginBottom: 6 }}>Admin sign in</h2>
        <p className="note" style={{ textAlign: "center", marginBottom: 22 }}>Authorised MELVORIN staff only.</p>
        <div className="field"><label htmlFor="pw">Password</label><input id="pw" name="password" type="password" autoComplete="current-password" required autoFocus /></div>
        {st?.error && <div className="alert bad" role="alert">{st.error}</div>}
        <button className="btn btn-primary" style={{ width: "100%", marginTop: 18 }} disabled={pending}>{pending ? "Checking…" : "Sign in"}</button>
      </form>
    </div>
  );
}
