"use client"

import { useState } from "react"
import { Send } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const inquiryTypes = ["General Inquiry", "Export Consultation", "Partnership", "Media & Press", "Platform Support"]

export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", company: "", inquiryType: "", message: "" })
  const [opened, setOpened] = useState(false)
  function submit(event: React.FormEvent) {
    event.preventDefault()
    const subject = `[${form.inquiryType}] ${form.name}${form.company ? ` — ${form.company}` : ""}`
    const body = [`Nama: ${form.name}`, `Email: ${form.email}`, `Perusahaan: ${form.company || "-"}`, `Jenis inquiry: ${form.inquiryType}`, "", form.message].join("\n")
    window.location.href = `mailto:inexport.official@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setOpened(true)
  }
  return <Card className="rounded-[2rem] border shadow-lg"><CardContent className="p-6 sm:p-8"><form onSubmit={submit} className="space-y-5"><div className="grid gap-5 sm:grid-cols-2"><Field label="Nama"><Input value={form.name} onChange={(event)=>setForm({...form,name:event.target.value})} required /></Field><Field label="Email"><Input type="email" value={form.email} onChange={(event)=>setForm({...form,email:event.target.value})} required /></Field><Field label="Perusahaan"><Input value={form.company} onChange={(event)=>setForm({...form,company:event.target.value})} /></Field><Field label="Jenis inquiry"><select value={form.inquiryType} onChange={(event)=>setForm({...form,inquiryType:event.target.value})} required className="h-9 w-full rounded-md border bg-transparent px-3 text-sm"><option value="">Pilih kebutuhan</option>{inquiryTypes.map((type)=><option key={type}>{type}</option>)}</select></Field></div><Field label="Pesan"><Textarea value={form.message} onChange={(event)=>setForm({...form,message:event.target.value})} rows={7} required placeholder="Ceritakan konteks, kebutuhan, dan hasil yang Anda harapkan." /></Field><Button type="submit" className="gradient-primary w-full rounded-xl border-0 text-white"><Send className="mr-2 h-4 w-4" />Siapkan email</Button>{opened ? <p role="status" className="text-sm leading-6 text-muted-foreground">Aplikasi email telah dibuka. Silakan review isi pesan, lalu tekan kirim.</p> : null}</form></CardContent></Card>
}

function Field({ label, children }: { label: string; children: React.ReactNode }) { return <label className="space-y-2 text-sm font-semibold"><span>{label}</span>{children}</label> }
