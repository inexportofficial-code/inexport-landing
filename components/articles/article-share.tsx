"use client"

import { Check, Copy, Facebook, Linkedin, Share2 } from "lucide-react"
import { useState } from "react"

export function ArticleShare({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false)
  const encodedUrl = encodeURIComponent(url)
  const encodedText = encodeURIComponent(`${title} — ${url}`)

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="article-detail-share" aria-label="Bagikan artikel">
      <p><Share2 /> Bagikan artikel</p>
      <div>
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Bagikan artikel ke LinkedIn"
        >
          <Linkedin />
        </a>
        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Bagikan artikel ke Facebook"
        >
          <Facebook />
        </a>
        <a
          href={`https://wa.me/?text=${encodedText}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Bagikan artikel melalui WhatsApp"
          className="article-detail-share__whatsapp"
        >
          WA
        </a>
        <button type="button" onClick={copyLink} aria-label="Salin tautan artikel">
          {copied ? <Check /> : <Copy />}
        </button>
      </div>
    </div>
  )
}
