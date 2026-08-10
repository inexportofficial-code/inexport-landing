"use client"

import Image from "next/image"
import { useEffect, useState } from "react"

type LoaderPhase = "visible" | "leaving" | "hidden"

const MINIMUM_VISIBLE_MS = 1500
const EXIT_DURATION_MS = 650
const MAXIMUM_WAIT_MS = 5000

export function PageLoader() {
  const [phase, setPhase] = useState<LoaderPhase>("visible")

  useEffect(() => {
    const root = document.documentElement
    const startedAt = performance.now()
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    root.classList.add("is-page-loading")

    let exitTimer: number | undefined
    let hideTimer: number | undefined
    let hasStartedExit = false

    const startExit = () => {
      if (hasStartedExit) return
      hasStartedExit = true

      const elapsed = performance.now() - startedAt
      const minimumDuration = reducedMotion ? 250 : MINIMUM_VISIBLE_MS
      const remaining = Math.max(0, minimumDuration - elapsed)

      exitTimer = window.setTimeout(() => {
        setPhase("leaving")

        hideTimer = window.setTimeout(
          () => {
            setPhase("hidden")
            root.classList.remove("is-page-loading")
            root.dataset.pageLoaderComplete = "true"
            window.dispatchEvent(new Event("inexport:page-loader-complete"))
          },
          reducedMotion ? 120 : EXIT_DURATION_MS,
        )
      }, remaining)
    }

    const maximumWaitTimer = window.setTimeout(startExit, MAXIMUM_WAIT_MS)

    if (document.readyState === "complete") {
      startExit()
    } else {
      window.addEventListener("load", startExit, { once: true })
    }

    return () => {
      window.removeEventListener("load", startExit)
      if (exitTimer) window.clearTimeout(exitTimer)
      if (hideTimer) window.clearTimeout(hideTimer)
      window.clearTimeout(maximumWaitTimer)
      root.classList.remove("is-page-loading")
    }
  }, [])

  if (phase === "hidden") return null

  return (
    <div
      className={`page-loader${phase === "leaving" ? " page-loader--leaving" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Memuat website INEXPORT"
    >
      <div className="page-loader__ambient page-loader__ambient--red" aria-hidden="true" />
      <div className="page-loader__ambient page-loader__ambient--orange" aria-hidden="true" />
      <div className="page-loader__grid" aria-hidden="true" />

      <div className="page-loader__content">
        <div className="page-loader__logo-wrap">
          <Image
            src="/inexportlogo.png"
            alt="INEXPORT"
            width={360}
            height={112}
            priority
            className="page-loader__logo page-loader__logo--color"
          />
          <Image
            src="/inexport-logo-white.webp"
            alt="Logo INEXPORT versi putih"
            width={360}
            height={112}
            priority
            className="page-loader__logo page-loader__logo--white"
          />
        </div>

        <div className="page-loader__divider" aria-hidden="true">
          <span />
          <i />
        </div>

        <p className="page-loader__tagline">From Local to Global</p>
        <p className="page-loader__journey">Prepare. Connect. Deal. Export.</p>

        <div className="page-loader__progress" aria-hidden="true">
          <span />
        </div>
      </div>

      <div className="page-loader__corner page-loader__corner--left" aria-hidden="true">
        Indonesia
      </div>
      <div className="page-loader__corner page-loader__corner--right" aria-hidden="true">
        The World
      </div>
    </div>
  )
}
