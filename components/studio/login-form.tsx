"use client"

import { useState } from "react"
import { LockKeyhole } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function LoginForm({ configured }: { configured: boolean }) {
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)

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
    <form onSubmit={login} className="mx-auto mt-10 max-w-md rounded-[2rem] border bg-card p-7 shadow-xl">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#BC1824]/10 text-[#BC1824]"><LockKeyhole className="h-6 w-6" /></div>
      <h2 className="mt-5 text-2xl font-bold">Masuk ke Content Studio</h2>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">Gunakan password admin untuk menulis, mengedit, dan menerbitkan artikel.</p>
      {!configured ? <p className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-700 dark:text-amber-300">Tambahkan CMS_ADMIN_PASSWORD dan CMS_SESSION_SECRET di environment terlebih dahulu.</p> : null}
      <label htmlFor="studio-password" className="mt-6 block text-sm font-semibold">Password</label>
      <Input id="studio-password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} className="mt-2 rounded-xl" required />
      {message ? <p role="alert" className="mt-3 text-sm text-[#BC1824]">{message}</p> : null}
      <Button type="submit" disabled={!configured || loading} className="gradient-primary mt-5 w-full rounded-xl border-0 text-white">{loading ? "Memeriksa…" : "Masuk"}</Button>
    </form>
  )
}
