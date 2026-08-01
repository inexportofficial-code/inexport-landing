import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return <div className="min-h-screen bg-background"><Header /><main className="mx-auto flex min-h-[65vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center"><p className="text-sm font-black uppercase tracking-[0.2em] text-[#BC1824]">404</p><h1 className="mt-4 text-4xl font-black">Halaman tidak ditemukan</h1><p className="mt-4 text-muted-foreground">Tautan mungkin berubah atau konten belum dipublikasikan.</p><Button asChild className="gradient-primary mt-7 rounded-full border-0 text-white"><Link href="/"><ArrowLeft className="mr-2 h-4 w-4" />Kembali ke Home</Link></Button></main><Footer /></div>
}
