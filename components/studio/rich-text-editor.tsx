"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import {
  Bold,
  Code2,
  Eye,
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
import { looksLikeArticleHtml, sanitizeArticleHtml } from "@/lib/article-html"

function ToolbarButton({
  label,
  onClick,
  children,
  disabled,
  active,
}: {
  label: string
  onClick: () => void
  children: React.ReactNode
  disabled?: boolean
  active?: boolean
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      className={active ? "is-active" : undefined}
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  )
}

function normalizeEditorHtml(value: string) {
  const trimmed = value.trim()
  if (!trimmed) return "<p><br></p>"
  return sanitizeArticleHtml(trimmed) || "<p><br></p>"
}

export function RichTextEditor({
  value,
  onChange,
  onFormatChange,
}: {
  value: string
  onChange: (value: string) => void
  onFormatChange?: (format: "html") => void
}) {
  const editorRef = useRef<HTMLDivElement>(null)
  const sourceRef = useRef<HTMLTextAreaElement>(null)
  const fileRef = useRef<HTMLInputElement>(null)
  const lastEmitted = useRef(value)
  const [mode, setMode] = useState<"visual" | "html">("visual")
  const [source, setSource] = useState(value)
  const [uploading, setUploading] = useState(false)
  const [message, setMessage] = useState("")

  useEffect(() => {
    const nextValue = value || "<p><br></p>"
    setSource(nextValue)

    const editor = editorRef.current
    if (!editor || mode !== "visual" || value === lastEmitted.current || editor.innerHTML === nextValue) return

    editor.innerHTML = normalizeEditorHtml(nextValue)
    lastEmitted.current = value
  }, [mode, value])

  useEffect(() => {
    if (mode === "visual" && editorRef.current && !editorRef.current.innerHTML) {
      editorRef.current.innerHTML = normalizeEditorHtml(value)
    }
  }, [mode, value])

  useEffect(() => {
    if (mode === "html") sourceRef.current?.focus()
  }, [mode])

  function publish(nextHtml: string) {
    const html = normalizeEditorHtml(nextHtml)
    lastEmitted.current = html
    setSource(html)
    onFormatChange?.("html")
    onChange(html)
  }

  function emitVisual() {
    publish(editorRef.current?.innerHTML || "")
  }

  function command(name: string, commandValue?: string) {
    if (mode !== "visual") return
    editorRef.current?.focus()
    document.execCommand(name, false, commandValue)
    emitVisual()
  }

  function addLink() {
    const url = window.prompt("Masukkan URL link (https://...)")?.trim()
    if (!url) return
    command("createLink", url)
  }

  function openHtmlMode() {
    const current = editorRef.current?.innerHTML || value
    setSource(current)
    setMode("html")
    setMessage("Mode HTML aktif. Kode akan dibersihkan saat diterapkan agar aman ditampilkan.")
  }

  function applyHtmlSource() {
    const safeHtml = normalizeEditorHtml(source)
    if (editorRef.current) editorRef.current.innerHTML = safeHtml
    publish(safeHtml)
    setMode("visual")
    setMessage("Kode HTML diterapkan ke tampilan visual.")
  }

  function handleSourceChange(nextSource: string) {
    setSource(nextSource)
    lastEmitted.current = nextSource
    onFormatChange?.("html")
    onChange(nextSource)
  }

  function handlePaste(event: React.ClipboardEvent<HTMLDivElement>) {
    const plainText = event.clipboardData.getData("text/plain").trim()
    if (!looksLikeArticleHtml(plainText)) return

    event.preventDefault()
    const safeHtml = normalizeEditorHtml(plainText)
    editorRef.current?.focus()
    document.execCommand("insertHTML", false, safeHtml)
    emitVisual()
    setMessage("Kode HTML yang ditempel sudah diterapkan sebagai konten artikel.")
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
      emitVisual()
      setMessage("Gambar berhasil disisipkan ke isi artikel.")
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Gambar gagal diunggah.")
    } finally {
      setUploading(false)
    }
  }

  const plainText = useMemo(
    () => (mode === "html" ? source : value).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(),
    [mode, source, value],
  )
  const words = plainText ? plainText.split(" ").length : 0

  return (
    <div className={`studio-editor ${mode === "html" ? "studio-editor--source" : ""}`}>
      <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={insertImage} hidden />

      <div className="studio-editor__modebar" aria-label="Mode editor artikel">
        <div>
          <strong>Mode penulisan</strong>
          <span>{mode === "visual" ? "Tampilan visual seperti hasil artikel" : "Edit kode HTML secara langsung"}</span>
        </div>
        <div className="studio-editor__mode-switch">
          <button type="button" className={mode === "visual" ? "is-active" : ""} onClick={mode === "visual" ? undefined : applyHtmlSource}>
            <Eye /> Visual
          </button>
          <button type="button" className={mode === "html" ? "is-active" : ""} onClick={mode === "html" ? undefined : openHtmlMode}>
            <Code2 /> HTML
          </button>
        </div>
      </div>

      {mode === "visual" ? (
        <>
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
            data-placeholder="Mulai tulis artikel. Gunakan heading, paragraf, daftar, quote, link, gambar, atau tempel kode HTML."
            onInput={emitVisual}
            onBlur={emitVisual}
            onPaste={handlePaste}
          />
        </>
      ) : (
        <div className="studio-editor__source-wrap">
          <div className="studio-editor__source-help">
            <Code2 />
            <p>
              Tempel atau tulis HTML seperti <code>&lt;h2&gt;</code>, <code>&lt;p&gt;</code>, <code>&lt;ul&gt;</code>, <code>&lt;blockquote&gt;</code>, <code>&lt;table&gt;</code>, dan <code>&lt;img&gt;</code>. Script, iframe, event handler, serta style berisiko akan dihapus otomatis.
            </p>
          </div>
          <textarea
            ref={sourceRef}
            className="studio-editor__source"
            value={source}
            onChange={(event) => handleSourceChange(event.target.value)}
            spellCheck={false}
            aria-label="Kode HTML isi artikel"
          />
          <div className="studio-editor__source-actions">
            <button type="button" onClick={applyHtmlSource}><Eye /> Terapkan dan lihat hasil</button>
          </div>
        </div>
      )}

      <div className="studio-editor__footer">
        <span>{words.toLocaleString("id-ID")} kata</span>
        <span>Estimasi baca {Math.max(1, Math.ceil(words / 200))} menit</span>
        <span>Format HTML</span>
        {message ? <strong role="status">{message}</strong> : null}
      </div>
    </div>
  )
}
