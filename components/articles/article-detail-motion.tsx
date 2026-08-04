"use client"

import { useEffect } from "react"

type Variant = "up" | "left" | "right" | "scale"
type MotionItem = { element: HTMLElement; variant: Variant; delay: number }
type MotionGroup = { root: HTMLElement; items: MotionItem[]; timer?: number }

const ITEM = "article-detail-motion-item"
const VISIBLE = "article-detail-motion-item--visible"
const CLASSES = [ITEM, VISIBLE, `${ITEM}--up`, `${ITEM}--left`, `${ITEM}--right`, `${ITEM}--scale`]

function element(value: Element | null | undefined): HTMLElement | null {
  return value instanceof HTMLElement ? value : null
}

function group(root: HTMLElement | null, entries: Array<[HTMLElement | null, Variant, number]>): MotionGroup | null {
  if (!root) return null
  const items = entries
    .filter((entry): entry is [HTMLElement, Variant, number] => Boolean(entry[0]))
    .map(([target, variant, delay]) => ({ element: target, variant, delay }))
  return items.length ? { root, items } : null
}

function discover(page: HTMLElement) {
  const groups: MotionGroup[] = []
  const hero = element(page.querySelector(".article-detail-hero__inner"))
  const heroCopy = element(hero?.querySelector(".article-detail-hero__copy"))
  const heroGroup = group(hero, [
    [element(heroCopy?.querySelector(".article-detail-eyebrow")), "left", 0],
    [element(heroCopy?.querySelector("h1")), "up", 70],
    [element(heroCopy?.querySelector(".article-detail-hero__excerpt")), "up", 155],
    [element(heroCopy?.querySelector(".article-detail-hero__meta")), "up", 235],
    [element(heroCopy?.querySelector(".article-detail-hero__tags")), "up", 310],
    [element(hero?.querySelector(".article-detail-hero__visual")), "scale", 115],
    [element(hero?.querySelector(".article-detail-hero__image-label")), "right", 360],
    [element(hero?.querySelector(".article-detail-hero__image-caption")), "up", 430],
  ])
  if (heroGroup) groups.push(heroGroup)

  const reading = element(page.querySelector(".article-detail-reading__inner"))
  const readingGroup = group(reading, [
    [element(reading?.querySelector(".article-detail-rail")), "left", 0],
    [element(reading?.querySelector(".article-detail-content__intro")), "up", 80],
    [element(reading?.querySelector(".article-detail-content > div[class*='articleBody']")), "up", 150],
    [element(reading?.querySelector(".article-detail-author")), "up", 230],
  ])
  if (readingGroup) groups.push(readingGroup)

  const relatedHeading = element(page.querySelector(".article-detail-related__heading"))
  const relatedHeadingGroup = group(relatedHeading, [
    [element(relatedHeading?.querySelector(".article-detail-eyebrow")), "left", 0],
    [element(relatedHeading?.querySelector("h2")), "up", 70],
    [element(relatedHeading?.querySelector(":scope > p")), "right", 145],
  ])
  if (relatedHeadingGroup) groups.push(relatedHeadingGroup)

  page.querySelectorAll<HTMLElement>(".article-detail-related__item").forEach((item, index) => {
    const itemGroup = group(item, [
      [element(item.querySelector(".article-detail-related__number")), "left", 0],
      [element(item.querySelector(".article-detail-related__copy")), "up", 60],
      [element(item.querySelector(".article-detail-related__arrow")), "right", 125],
    ])
    if (itemGroup) groups.push(itemGroup)
  })

  return groups
}

function prepare(entry: MotionGroup) {
  entry.items.forEach(({ element: target, variant, delay }) => {
    target.classList.add(ITEM, `${ITEM}--${variant}`)
    target.style.setProperty("--article-motion-delay", `${delay}ms`)
  })
}

function reveal(entry: MotionGroup) {
  entry.items.forEach(({ element: target }) => target.classList.add(VISIBLE))
  entry.timer = window.setTimeout(() => {
    entry.items.forEach(({ element: target }) => {
      target.classList.remove(...CLASSES)
      target.style.removeProperty("--article-motion-delay")
    })
  }, 1200)
}

export function ArticleDetailMotion() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>(".article-detail-page")
    if (!page || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let groups: MotionGroup[] = []
    let observer: IntersectionObserver | null = null
    let loaderObserver: MutationObserver | null = null
    let safetyTimer: number | undefined
    let started = false

    const start = () => {
      if (started) return
      started = true
      groups = discover(page)
      page.classList.add("article-detail-motion-enabled")
      groups.forEach(prepare)

      if (!("IntersectionObserver" in window)) {
        groups.forEach(reveal)
        return
      }

      const map = new Map(groups.map((entry) => [entry.root, entry]))
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const motionGroup = map.get(entry.target as HTMLElement)
          if (!motionGroup) return
          reveal(motionGroup)
          observer?.unobserve(entry.target)
        })
      }, { threshold: 0.08, rootMargin: "0px 0px -5% 0px" })

      groups.forEach((entry) => observer?.observe(entry.root))
    }

    const loaderFinished = () =>
      !document.documentElement.classList.contains("is-page-loading") &&
      !document.querySelector(".page-loader")

    const waitForLoader = () => {
      if (loaderFinished()) {
        window.requestAnimationFrame(start)
        return
      }

      loaderObserver = new MutationObserver(() => {
        if (!loaderFinished()) return
        loaderObserver?.disconnect()
        loaderObserver = null
        window.requestAnimationFrame(start)
      })
      loaderObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
      loaderObserver.observe(document.body, { childList: true, subtree: true })
      safetyTimer = window.setTimeout(start, 6500)
    }

    const frame = window.requestAnimationFrame(() => window.requestAnimationFrame(waitForLoader))

    return () => {
      window.cancelAnimationFrame(frame)
      if (safetyTimer) window.clearTimeout(safetyTimer)
      loaderObserver?.disconnect()
      observer?.disconnect()
      groups.forEach((entry) => {
        if (entry.timer) window.clearTimeout(entry.timer)
        entry.items.forEach(({ element: target }) => {
          target.classList.remove(...CLASSES)
          target.style.removeProperty("--article-motion-delay")
        })
      })
      page.classList.remove("article-detail-motion-enabled")
    }
  }, [])

  return null
}
