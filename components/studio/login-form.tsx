"use client"

import { useState } from "react"
import { ArrowRight, Eye, EyeOff, LockKeyhole, ShieldCheck } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function LoginForm({ configured }: { configured: boolean }) {
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  async function login(event: React.FormEvent) {
    event.preventDefault()
    setLoading(true)
    setMessage("")
    const response = await fetch("/api/cms/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    })
    const result = await response.json().catch(() => ({}))
    if (response.ok) window.location.reload()
    else setMessage(result.message || "Login gagal.")
    setLoading(false)
  }

  return (
    <section className="studio-login-shell">
      <div className="studio-login-shell__story">
        <span><ShieldCheck className="h-4 w-4" />Secure editorial access</span>
        <h2>Publish with clarity, consistency, and control.</h2>
        <p>Content Studio menyatukan penulisan, optimasi SEO, media, status publikasi, dan pengelolaan artikel.</p>
        <div className="studio-login-shell__steps">
          <div><b>01</b><span>Write</span></div>
          <div><b>02</b><span>Optimize</span></div>
          <div><b>03</b><span>Review</span></div>
          <div><b>04</b><span>Publish</span></div>
        </div>
      </div>

      <form onSubmit={login} className="studio-login-form">
        <span className="studio-login-form__icon"><LockKeyhole className="h-6 w-6" /></span>
        <p className="studio-login-form__kicker">Administrator access</p>
        <h2>Masuk ke Content Studio</h2>
        <p>Gunakan password admin untuk menulis, mengedit, dan menerbitkan artikel.</p>

        {!configured ? <div className="studio-alert studio-alert--warning">Tambahkan CMS_ADMIN_PASSWORD dan CMS_SESSION_SECRET pada environment terlebih dahulu.</div> : null}

        <label className="studio-login-form__field" htmlFor="studio-password">
          <span>Password</span>
          <div>
            <Input id="studio-password" type={showPassword ? "text" : "password"} autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
            <button type="button" onClick={() => setShowPassword((current) => !current)} aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}>{showPassword ? <EyeOff /> : <Eye />}</button>
          </div>
        </label>

        {message ? <p role="alert" className="studio-login-form__error">{message}</p> : null}
        <Button type="submit" disabled={!configured || loading} className="studio-login-form__submit">
          {loading ? "Memeriksa…" : "Masuk ke Studio"}<ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </form>
    </section>
  )
}
