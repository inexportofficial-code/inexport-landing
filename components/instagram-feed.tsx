import { ExternalLink, Instagram } from "lucide-react"

import type { InstagramMedia } from "@/lib/instagram"
import { SOCIAL_LINKS } from "@/lib/social-links"

function captionExcerpt(caption?: string) {
  if (!caption) return "Lihat aktivitas terbaru INEXPORT di Instagram."
  const normalized = caption.replace(/\s+/g, " ").trim()
  return normalized.length > 110 ? `${normalized.slice(0, 107)}...` : normalized
}

export function InstagramFeed({ posts }: { posts: InstagramMedia[] }) {
  return (
    <section className="home-instagram" aria-labelledby="instagram-feed-title">
      <div className="home-instagram__mesh" aria-hidden="true" />
      <div className="home-instagram__inner">
        <div className="home-instagram__heading">
          <div>
            <p className="home-instagram__eyebrow">INEXPORT on Instagram</p>
            <h2 id="instagram-feed-title">Ikuti aktivitas, edukasi, dan perjalanan INEXPORT.</h2>
          </div>
          <div className="home-instagram__intro">
            <p>
              Temukan update program, pengetahuan ekspor, kolaborasi, dan cerita dari ekosistem
              INEXPORT melalui kanal Instagram resmi kami.
            </p>
            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer">
              <Instagram className="h-4 w-4" /> @pkmk_inexport <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>

        {posts.length ? (
          <div className="home-instagram__grid">
            {posts.map((post) => {
              const imageUrl = post.media_type === "VIDEO" ? post.thumbnail_url || post.media_url : post.media_url
              if (!imageUrl) return null

              return (
                <a
                  key={post.id}
                  href={post.permalink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="home-instagram__post"
                  aria-label={`Buka postingan Instagram INEXPORT: ${captionExcerpt(post.caption)}`}
                >
                  {/* Dynamic Instagram CDN hosts are intentionally rendered without Next Image. */}
                  <img src={imageUrl} alt={captionExcerpt(post.caption)} loading="lazy" />
                  <span className="home-instagram__overlay" aria-hidden="true" />
                  <span className="home-instagram__post-icon"><Instagram className="h-5 w-5" /></span>
                  <p>{captionExcerpt(post.caption)}</p>
                </a>
              )
            })}
          </div>
        ) : (
          <div className="home-instagram__fallback">
            <Instagram className="h-6 w-6" />
            <div>
              <strong>Terhubung dengan Instagram INEXPORT</strong>
              <p>Postingan terbaru akan tampil otomatis setelah Instagram Graph API dikonfigurasi.</p>
            </div>
            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer">
              Buka Instagram <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        )}
      </div>
    </section>
  )
}
