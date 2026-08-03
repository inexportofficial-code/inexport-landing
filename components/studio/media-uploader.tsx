"use client"

import { useRef, useState } from "react"
import { ImagePlus, Link2, LoaderCircle, Trash2, UploadCloud } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export async function uploadCmsImage(file: File) {
  const formData = new FormData()
  formData.append("file", file)
  const response = await fetch("/api/cms/media", { method: "POST", body: formData })
  const result = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(result.message || "Gambar gagal diunggah.")
  return result as { url: string; path: string; name: string; size: number; type: string }
}

export function MediaUploader({
  value,
  alt,
  onValueChange,
  onAltChange,
}: {
  value: string
  alt: string
  onValueChange: (value: string) => void
  onAltChange: (value: string) => void
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const [message, setMessage] = useState("")

  async function selectFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ""
    if (!file) return
    setUploading(true)
    setMessage("")
    try {
      const result = await uploadCmsImage(file)
      onValueChange(result.url)
      if (!alt) onAltChange(file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "))
      setMessage("Featured image berhasil diunggah.")
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Gambar gagal diunggah.")
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="studio-media-field">
      <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={selectFile} hidden />
      <div className="studio-media-field__preview">
        {value ? (
          // CMS preview needs to support any configured Supabase Storage domain.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt={alt || "Preview featured image"} />
        ) : (
          <div className="studio-media-field__empty">
            <ImagePlus className="h-7 w-7" />
            <strong>Featured image</strong>
            <span>JPG, PNG, WEBP, atau GIF · maksimal 5 MB</span>
          </div>
        )}
      </div>

      <div className="studio-media-field__actions">
        <Button type="button" variant="outline" onClick={() => inputRef.current?.click()} disabled={uploading}>
          {uploading ? <LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> : <UploadCloud className="mr-2 h-4 w-4" />}
          {uploading ? "Mengunggah…" : value ? "Ganti gambar" : "Upload gambar"}
        </Button>
        {value ? (
          <Button type="button" variant="ghost" className="text-[#BC1824]" onClick={() => onValueChange("")}>
            <Trash2 className="mr-2 h-4 w-4" />Hapus
          </Button>
        ) : null}
      </div>

      <label className="studio-field">
        <span><Link2 className="h-3.5 w-3.5" />URL gambar</span>
        <Input value={value} onChange={(event) => onValueChange(event.target.value)} placeholder="https://..." />
      </label>
      <label className="studio-field">
        <span>Alt text gambar <b>Wajib untuk SEO & aksesibilitas</b></span>
        <Input value={alt} onChange={(event) => onAltChange(event.target.value)} placeholder="Jelaskan isi gambar secara spesifik" />
      </label>
      {message ? <p className="studio-media-field__message" role="status">{message}</p> : null}
    </div>
  )
}
