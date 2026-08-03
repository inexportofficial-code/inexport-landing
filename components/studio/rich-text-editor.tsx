"use client"

import { useEffect, useRef, useState } from "react"
import {
  Bold,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  LoaderCircle,
  Quote,
  Redo2,
  RemoveFormatting,
  Undo2,
  Underline,
} from "lucide-react"

import { uploadCmsImage } from "@/components/studio/media-uploader"

function ToolbarButton({ label, onClick, children, disabled }: { label: string; onClick: () => void; children: React.ReactNode; disabled?: boolean }) {
  return <button type="button" title={label} aria-label={label} onMouseDown={(event) => event.preventDefault()} onClick={onClick} disabled={disabled}>{children}</button>
}

export function RichTextEditor({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const editorRef = useRef<HTMLDivElement>(null)
  const fileRef = useRef<HTMLInputElement>(null)
  const lastEmitted = useRef(value)
  const [uploading, setUploading] = useState(false)
  const [message, setMessage] = useState("")

  useEffect(() => {
    const editor = editorRef.current
    if (!editor || value === lastEmitted.current || editor.innerHTML === value) return
    editor.innerHTML = value || "<p><br></p>"
    lastEmitted.current = value
  }, [value])

  useEffect(() => {
    if (editorRef.current && !editorRef.current.innerHTML) editorRef.current.innerHTML = value || "<p><br></p>"
  }, [value])

  function emit() {
    const html = editorRef.current?.innerHTML || ""
    lastEmitted.current = html
    onChange(html)
  }

  function command(name: string, commandValue?: string) {
    editorRef.current?.focus()
    document.execCommand(name, false, commandValue)
    emit()
  }

  function addLink() {
    const url = window.prompt("Masukkan URL link (https://...)")?.trim()
    if (!url) return
    command("createLink", url)
  }

  async function insertImage(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ""
    if (!file) return

    const alt = window.prompt("Alt text gambar (wajib untuk SEO dan aksesibilitas):")?.trim()
    if (!alt) {
      setMessage("Gambar tidak disisipkan karena alt text belum diisi.")
      return
    }
    const caption = window.prompt("Caption gambar (opsional):")?.trim() || ""

    setUploading(true)
    setMessage("")
    try {
      const result = await uploadCmsImage(file)
      const safeAlt = alt.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      const safeCaption = caption.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      editorRef.current?.focus()
      document.execCommand(
        "insertHTML",
        false,
        `<figure><img src="${result.url}" alt="${safeAlt}" loading="lazy" />${safeCaption ? `<figcaption>${safeCaption}</figcaption>` : ""}</figure><p><br></p>`,
      )
      emit()
      setMessage("Gambar berhasil disisipkan ke isi artikel.")
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Gambar gagal diunggah.")
    } finally {
      setUploading(false)
    }
  }

  const plainText = value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()
  const words = plainText ? plainText.split(" ").length : 0

  return (
    <div className="studio-editor">
      <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={insertImage} hidden />
      <div className="studio-editor__toolbar" aria-label="Toolbar editor artikel">
        <div>
          <ToolbarButton label="Undo" onClick={() => command("undo")}><Undo2 /></ToolbarButton>
          <ToolbarButton label="Redo" onClick={() => command("redo")}><Redo2 /></ToolbarButton>
        </div>
        <div>
          <ToolbarButton label="Paragraf" onClick={() => command("formatBlock", "p")}><span className="studio-editor__paragraph">P</span></ToolbarButton>
          <ToolbarButton label="Heading 2" onClick={() => command("formatBlock", "h2")}><Heading2 /></ToolbarButton>
          <ToolbarButton label="Heading 3" onClick={() => command("formatBlock", "h3")}><Heading3 /></ToolbarButton>
        </div>
        <div>
          <ToolbarButton label="Bold" onClick={() => command("bold")}><Bold /></ToolbarButton>
          <ToolbarButton label="Italic" onClick={() => command("italic")}><Italic /></ToolbarButton>
          <ToolbarButton label="Underline" onClick={() => command("underline")}><Underline /></ToolbarButton>
          <ToolbarButton label="Hapus format" onClick={() => command("removeFormat")}><RemoveFormatting /></ToolbarButton>
        </div>
        <div>
          <ToolbarButton label="Bullet list" onClick={() => command("insertUnorderedList")}><List /></ToolbarButton>
          <ToolbarButton label="Numbered list" onClick={() => command("insertOrderedList")}><ListOrdered /></ToolbarButton>
          <ToolbarButton label="Quote" onClick={() => command("formatBlock", "blockquote")}><Quote /></ToolbarButton>
          <ToolbarButton label="Link" onClick={addLink}><Link2 /></ToolbarButton>
          <ToolbarButton label="Sisipkan gambar" onClick={() => fileRef.current?.click()} disabled={uploading}>
            {uploading ? <LoaderCircle className="animate-spin" /> : <ImagePlus />}
          </ToolbarButton>
        </div>
      </div>

      <div
        ref={editorRef}
        className="studio-editor__canvas"
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-multiline="true"
        data-placeholder="Mulai tulis artikel. Gunakan heading, paragraf, daftar, quote, link, dan gambar agar konten mudah dipindai pembaca."
        onInput={emit}
        onBlur={emit}
      />

      <div className="studio-editor__footer">
        <span>{words.toLocaleString("id-ID")} kata</span>
        <span>Estimasi baca {Math.max(1, Math.ceil(words / 200))} menit</span>
        {message ? <strong role="status">{message}</strong> : null}
      </div>
    </div>
  )
}
