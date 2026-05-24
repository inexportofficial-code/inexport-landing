"use client"

import { useEffect, useState } from "react"
import { Languages } from "lucide-react"

declare global {
  interface Window {
    googleTranslateElementInit?: () => void
    google?: {
      translate?: {
        TranslateElement: new (
          options: {
            pageLanguage: string
            includedLanguages: string
            autoDisplay: boolean
          },
          elementId: string
        ) => void
      }
    }
  }
}

function setGoogleTranslateCookie(lang: "id" | "en") {
  const value = lang === "id" ? "/id/id" : "/id/en"

  document.cookie = `googtrans=${value}; path=/`
  document.cookie = `googtrans=${value}; path=/; domain=${window.location.hostname}`

  const hostnameParts = window.location.hostname.split(".")
  if (hostnameParts.length > 1) {
    const rootDomain = hostnameParts.slice(-2).join(".")
    document.cookie = `googtrans=${value}; path=/; domain=.${rootDomain}`
  }
}

function waitForGoogleSelect(callback: (select: HTMLSelectElement) => void) {
  let attempts = 0

  const interval = window.setInterval(() => {
    const select = document.querySelector(".goog-te-combo") as HTMLSelectElement | null

    if (select) {
      window.clearInterval(interval)
      callback(select)
      return
    }

    attempts += 1

    if (attempts > 30) {
      window.clearInterval(interval)
      window.location.reload()
    }
  }, 200)
}

export function GoogleTranslate() {
  const [activeLang, setActiveLang] = useState<"id" | "en">("id")

  useEffect(() => {
    window.googleTranslateElementInit = () => {
      if (!window.google?.translate?.TranslateElement) return

      new window.google.translate.TranslateElement(
        {
          pageLanguage: "id",
          includedLanguages: "id,en",
          autoDisplay: false,
        },
        "google_translate_element"
      )
    }

    if (!document.getElementById("google-translate-script")) {
      const script = document.createElement("script")
      script.id = "google-translate-script"
      script.src =
        "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
      script.async = true
      document.body.appendChild(script)
    }

    const currentCookie = document.cookie
      .split("; ")
      .find((row) => row.startsWith("googtrans="))

    if (currentCookie?.includes("/id/en")) {
      setActiveLang("en")
    } else {
      setActiveLang("id")
    }
  }, [])

  const changeLanguage = (lang: "id" | "en") => {
    setActiveLang(lang)
    setGoogleTranslateCookie(lang)

    waitForGoogleSelect((select) => {
      select.value = lang
      select.dispatchEvent(new Event("change"))

      setTimeout(() => {
        window.location.reload()
      }, 300)
    })
  }

  return (
    <div className="relative">
      {/* Keep Google Translate mounted but visually hidden */}
      <div id="google_translate_element" className="google-translate-hidden" />

      <div className="flex h-10 items-center gap-1 rounded-full border bg-background/70 p-1 shadow-sm backdrop-blur-xl">
        <div className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground">
          <Languages className="h-4 w-4" />
        </div>

        <button
          type="button"
          onClick={() => changeLanguage("id")}
          className={[
            "h-8 rounded-full px-3 text-xs font-bold transition-all duration-300",
            activeLang === "id"
              ? "bg-[#BC1824] text-white shadow-sm"
              : "text-muted-foreground hover:bg-muted hover:text-foreground",
          ].join(" ")}
        >
          ID
        </button>

        <button
          type="button"
          onClick={() => changeLanguage("en")}
          className={[
            "h-8 rounded-full px-3 text-xs font-bold transition-all duration-300",
            activeLang === "en"
              ? "bg-[#BC1824] text-white shadow-sm"
              : "text-muted-foreground hover:bg-muted hover:text-foreground",
          ].join(" ")}
        >
          EN
        </button>
      </div>
    </div>
  )
}