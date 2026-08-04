"use client"

import { useEffect } from "react"

type MotionVariant = "up" | "left" | "right" | "scale"

type MotionItem = {
  element: HTMLElement
  variant: MotionVariant
  delay: number
  duration: number
}

type MotionGroup = {
  root: HTMLElement
  items: MotionItem[]
  cleanupTimer?: number
}

const ITEM_CLASS = "resources-motion-item"
const VISIBLE_CLASS = "resources-motion-item--visible"
const VARIANT_PREFIX = "resources-motion-item--"
const MOTION_CLASSES = [
  ITEM_CLASS,
  VISIBLE_CLASS,
  `${VARIANT_PREFIX}up`,
  `${VARIANT_PREFIX}left`,
  `${VARIANT_PREFIX}right`,
  `${VARIANT_PREFIX}scale`,
]

const DEFAULT_DURATION = 700
const DEFAULT_STAGGER = 76

function asElement(value: Element | null | undefined): HTMLElement | null {
  return value instanceof HTMLElement ? value : null
}

function queryAll(root: ParentNode, selector: string): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(selector))
}

function directChildren(root: HTMLElement | null): HTMLElement[] {
  if (!root) return []
  return Array.from(root.children).filter(
    (child): child is HTMLElement => child instanceof HTMLElement,
  )
}

function createGroup(root: HTMLElement | null): MotionGroup | null {
  return root ? { root, items: [] } : null
}

function addItem(
  group: MotionGroup | null,
  element: HTMLElement | null,
  variant: MotionVariant = "up",
  delay = 0,
  duration = DEFAULT_DURATION,
) {
  if (!group || !element || group.items.some((item) => item.element === element)) return
  group.items.push({ element, variant, delay, duration })
}

function addItems(
  group: MotionGroup | null,
  elements: HTMLElement[],
  options: {
    variant?: MotionVariant | ((index: number) => MotionVariant)
    startDelay?: number
    stagger?: number
    duration?: number
  } = {},
) {
  const {
    variant = "up",
    startDelay = 0,
    stagger = DEFAULT_STAGGER,
    duration = DEFAULT_DURATION,
  } = options

  elements.forEach((element, index) => {
    addItem(
      group,
      element,
      typeof variant === "function" ? variant(index) : variant,
      startDelay + index * stagger,
      duration,
    )
  })
}

function addSharedCta(groups: MotionGroup[], page: HTMLElement) {
  const cta = asElement(page.querySelector(".site-cta"))
  const ctaInner = asElement(cta?.querySelector(".site-cta__inner"))
  const group = createGroup(ctaInner)
  if (!group || !ctaInner) return

  addItem(group, asElement(ctaInner.querySelector(".site-cta__eyebrow")), "left", 0, 560)
  addItem(group, asElement(ctaInner.querySelector(".site-cta__copy h2")), "up", 70, 740)
  addItem(group, asElement(ctaInner.querySelector(".site-cta__description")), "up", 145, 620)
  addItem(group, asElement(ctaInner.querySelector(".site-cta__journey > p")), "right", 205, 560)
  addItems(group, queryAll(ctaInner, ".site-cta__journey > div > span"), {
    startDelay: 260,
    stagger: 62,
    duration: 560,
  })
  addItems(group, queryAll(ctaInner, ".site-cta__actions > *"), {
    startDelay: 430,
    stagger: 72,
    duration: 600,
  })

  groups.push(group)
}

function addFooter(groups: MotionGroup[], page: HTMLElement) {
  const footer = asElement(page.querySelector(".site-footer"))
  const group = createGroup(footer)
  if (!group || !footer) return

  addItem(group, asElement(footer.querySelector(".site-footer__brand-column")), "left", 0, 720)
  addItems(group, queryAll(footer, ".site-footer__link-group"), {
    startDelay: 90,
    stagger: 68,
    duration: 620,
  })
  addItem(group, asElement(footer.querySelector(".site-footer__contact-intro")), "left", 260, 600)
  addItems(group, queryAll(footer, ".site-footer__contact-item"), {
    variant: "right",
    startDelay: 300,
    stagger: 55,
    duration: 580,
  })
  addItems(group, directChildren(asElement(footer.querySelector(".site-footer__bottom"))), {
    variant: (index) => (index === 0 ? "left" : "right"),
    startDelay: 410,
    stagger: 70,
    duration: 580,
  })

  groups.push(group)
}

function discoverGroups(page: HTMLElement): MotionGroup[] {
  const groups: MotionGroup[] = []

  const hero = asElement(page.querySelector(".resources-hero"))
  const heroInner = asElement(hero?.querySelector(".resources-hero__inner"))
  const heroGroup = createGroup(heroInner)

  if (heroGroup && heroInner) {
    addItem(heroGroup, asElement(heroInner.querySelector(".resources-eyebrow")), "left", 0, 580)
    addItem(heroGroup, asElement(heroInner.querySelector("h1")), "up", 75, 790)
    addItem(heroGroup, asElement(heroInner.querySelector(".resources-hero__description")), "up", 165, 680)
    addItems(heroGroup, queryAll(heroInner, ".resources-hero__actions > *"), {
      startDelay: 245,
      stagger: 75,
      duration: 600,
    })
    addItems(heroGroup, queryAll(heroInner, ".resources-hero__signals > div"), {
      startDelay: 350,
      stagger: 70,
      duration: 580,
    })
    addItem(heroGroup, asElement(heroInner.querySelector(".resources-hero__visual")), "scale", 115, 860)
    addItem(heroGroup, asElement(heroInner.querySelector(".resources-hero__image-label")), "right", 430, 580)
    addItem(heroGroup, asElement(heroInner.querySelector(".resources-hero__image-caption")), "up", 500, 640)
    addItem(heroGroup, asElement(heroInner.querySelector(".resources-hero__vertical-label")), "right", 570, 560)
    groups.push(heroGroup)
  }

  const paths = asElement(page.querySelector(".resources-paths"))
  const pathsIntro = asElement(paths?.querySelector(".resources-paths__intro"))
  const pathsIntroGroup = createGroup(pathsIntro)

  if (pathsIntroGroup && pathsIntro) {
    addItem(pathsIntroGroup, asElement(pathsIntro.querySelector(".resources-eyebrow")), "left", 0, 570)
    addItem(pathsIntroGroup, asElement(pathsIntro.querySelector("h2")), "up", 75, 750)
    addItem(pathsIntroGroup, asElement(pathsIntro.querySelector(":scope > p")), "up", 150, 640)
    const summary = asElement(pathsIntro.querySelector(".resources-paths__summary"))
    addItem(pathsIntroGroup, summary, "scale", 225, 620)
    addItem(pathsIntroGroup, asElement(summary?.querySelector("svg")), "scale", 300, 540)
    addItem(pathsIntroGroup, asElement(summary?.querySelector("span")), "up", 350, 550)
    groups.push(pathsIntroGroup)
  }

  queryAll(paths ?? page, ".resources-path-row").forEach((row, index) => {
    const rowGroup = createGroup(row)
    if (!rowGroup) return

    addItem(rowGroup, asElement(row.querySelector(".resources-path-row__number")), "left", 0, 520)
    addItem(rowGroup, asElement(row.querySelector(".resources-path-row__icon")), "scale", 55, 570)
    addItem(rowGroup, asElement(row.querySelector(".resources-path-row__copy > p")), "up", 105, 520)
    addItem(rowGroup, asElement(row.querySelector(".resources-path-row__copy h3")), "up", 155, 640)
    addItem(rowGroup, asElement(row.querySelector(".resources-path-row__copy > span")), "up", 215, 610)
    addItem(
      rowGroup,
      asElement(row.querySelector(".resources-path-row__action")),
      index % 2 === 0 ? "right" : "up",
      275,
      560,
    )
    groups.push(rowGroup)
  })

  const actionMap = asElement(page.querySelector(".resources-action-map"))
  const actionHeading = asElement(actionMap?.querySelector(".resources-section-heading"))
  const actionHeadingGroup = createGroup(actionHeading)

  if (actionHeadingGroup && actionHeading) {
    addItem(actionHeadingGroup, asElement(actionHeading.querySelector(".resources-eyebrow")), "left", 0, 570)
    addItem(actionHeadingGroup, asElement(actionHeading.querySelector("h2")), "up", 75, 760)
    addItem(actionHeadingGroup, asElement(actionHeading.querySelector(":scope > p")), "right", 155, 650)
    groups.push(actionHeadingGroup)
  }

  queryAll(actionMap ?? page, ".resources-action-map__journey > li").forEach((item, index) => {
    const itemGroup = createGroup(item)
    if (!itemGroup) return

    const topline = asElement(item.querySelector(".resources-action-map__topline"))
    addItem(itemGroup, topline, index % 2 === 0 ? "left" : "right", 0, 600)
    addItem(itemGroup, asElement(topline?.querySelector("span")), "left", 55, 500)
    addItem(itemGroup, asElement(topline?.querySelector("svg")), "scale", 100, 540)
    addItem(itemGroup, asElement(item.querySelector("h3")), "up", 155, 650)
    addItem(itemGroup, asElement(item.querySelector("p")), "up", 220, 610)
    addItem(itemGroup, asElement(item.querySelector(".resources-action-map__check")), "scale", 285, 520)
    groups.push(itemGroup)
  })

  const reading = asElement(page.querySelector(".resources-reading"))
  const readingHeading = asElement(reading?.querySelector(".resources-section-heading"))
  const readingHeadingGroup = createGroup(readingHeading)

  if (readingHeadingGroup && readingHeading) {
    addItem(readingHeadingGroup, asElement(readingHeading.querySelector(".resources-eyebrow")), "left", 0, 570)
    addItem(readingHeadingGroup, asElement(readingHeading.querySelector("h2")), "up", 75, 750)
    addItem(readingHeadingGroup, asElement(readingHeading.querySelector(":scope > p")), "right", 150, 650)
    groups.push(readingHeadingGroup)
  }

  const featured = asElement(reading?.querySelector(".resources-featured-article"))
  const featuredGroup = createGroup(featured)
  if (featuredGroup && featured) {
    addItem(featuredGroup, asElement(featured.querySelector(".resources-featured-article__media")), "scale", 0, 780)
    addItem(featuredGroup, asElement(featured.querySelector(".resources-featured-article__badge")), "left", 115, 540)
    addItem(featuredGroup, asElement(featured.querySelector(".resources-featured-article__meta")), "up", 175, 540)
    addItem(featuredGroup, asElement(featured.querySelector("h3")), "up", 235, 680)
    addItem(featuredGroup, asElement(featured.querySelector(".resources-featured-article__copy > p")), "up", 310, 620)
    addItem(featuredGroup, asElement(featured.querySelector(".resources-featured-article__link")), "right", 385, 560)
    groups.push(featuredGroup)
  }

  queryAll(reading ?? page, ".resources-article-row").forEach((row, index) => {
    const rowGroup = createGroup(row)
    if (!rowGroup) return

    addItem(rowGroup, asElement(row.querySelector(".resources-article-row__index")), "left", 0, 500)
    addItem(rowGroup, asElement(row.querySelector("p")), "up", 55, 500)
    addItem(rowGroup, asElement(row.querySelector("h3")), "up", 110, 620)
    addItem(rowGroup, asElement(row.querySelector("div > span")), "up", 170, 580)
    addItem(rowGroup, asElement(row.querySelector(":scope > svg")), "right", 230 + index * 20, 520)
    groups.push(rowGroup)
  })

  const allLink = asElement(reading?.querySelector(".resources-reading__all-link"))
  const allLinkGroup = createGroup(allLink)
  if (allLinkGroup && allLink) {
    addItem(allLinkGroup, allLink, "up", 0, 580)
    groups.push(allLinkGroup)
  }

  const faq = asElement(page.querySelector(".resources-faq"))
  const faqIntro = asElement(faq?.querySelector(".resources-faq__intro"))
  const faqIntroGroup = createGroup(faqIntro)

  if (faqIntroGroup && faqIntro) {
    addItem(faqIntroGroup, asElement(faqIntro.querySelector(".resources-eyebrow")), "left", 0, 570)
    addItem(faqIntroGroup, asElement(faqIntro.querySelector("h2")), "up", 75, 750)
    addItem(faqIntroGroup, asElement(faqIntro.querySelector(":scope > p")), "up", 150, 640)
    const note = asElement(faqIntro.querySelector(".resources-faq__note"))
    addItem(faqIntroGroup, note, "scale", 225, 620)
    addItem(faqIntroGroup, asElement(note?.querySelector("svg")), "scale", 290, 520)
    addItem(faqIntroGroup, asElement(note?.querySelector("span")), "up", 340, 560)
    groups.push(faqIntroGroup)
  }

  queryAll(faq ?? page, ".resources-faq-item").forEach((item, index) => {
    const itemGroup = createGroup(item)
    if (!itemGroup) return

    const summary = asElement(item.querySelector("summary"))
    addItem(itemGroup, summary, index % 2 === 0 ? "right" : "up", 0, 590)
    addItem(itemGroup, asElement(summary?.querySelector("span")), "left", 55, 480)
    addItem(itemGroup, asElement(summary?.querySelector("strong")), "up", 100, 560)
    addItem(itemGroup, asElement(summary?.querySelector("svg")), "scale", 145, 500)
    groups.push(itemGroup)
  })

  addSharedCta(groups, page)
  addFooter(groups, page)

  return groups.filter((group) => group.items.length > 0)
}

function prepareGroup(group: MotionGroup) {
  group.items.forEach(({ element, variant, delay, duration }) => {
    element.classList.add(ITEM_CLASS, `${VARIANT_PREFIX}${variant}`)
    element.style.setProperty("--resources-motion-delay", `${delay}ms`)
    element.style.setProperty("--resources-motion-duration", `${duration}ms`)
  })
}

function revealGroup(group: MotionGroup) {
  group.items.forEach(({ element }) => element.classList.add(VISIBLE_CLASS))

  const longestAnimation = Math.max(
    ...group.items.map(({ delay, duration }) => delay + duration),
    DEFAULT_DURATION,
  )

  group.cleanupTimer = window.setTimeout(() => {
    group.items.forEach(({ element }) => {
      element.classList.remove(...MOTION_CLASSES)
      element.style.removeProperty("--resources-motion-delay")
      element.style.removeProperty("--resources-motion-duration")
    })
  }, longestAnimation + 100)
}

function cleanupGroups(groups: MotionGroup[]) {
  groups.forEach((group) => {
    if (group.cleanupTimer) window.clearTimeout(group.cleanupTimer)
    group.items.forEach(({ element }) => {
      element.classList.remove(...MOTION_CLASSES)
      element.style.removeProperty("--resources-motion-delay")
      element.style.removeProperty("--resources-motion-duration")
    })
  })
}

export function ResourcesEntranceMotion() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const page = document.querySelector<HTMLElement>(".resources-page")

    if (!page || reduceMotion) return

    let groups: MotionGroup[] = []
    let intersectionObserver: IntersectionObserver | null = null
    let loaderObserver: MutationObserver | null = null
    let safetyTimer: number | undefined
    let started = false

    const startMotion = () => {
      if (started) return
      started = true

      groups = discoverGroups(page)
      page.classList.add("resources-motion-enabled")
      groups.forEach(prepareGroup)

      if (!("IntersectionObserver" in window)) {
        groups.forEach(revealGroup)
        return
      }

      const groupMap = new Map<HTMLElement, MotionGroup>()
      groups.forEach((group) => groupMap.set(group.root, group))

      intersectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return

            const root = entry.target as HTMLElement
            const group = groupMap.get(root)
            if (!group) return

            revealGroup(group)
            intersectionObserver?.unobserve(root)
          })
        },
        {
          threshold: 0.1,
          rootMargin: "0px 0px -6% 0px",
        },
      )

      groups.forEach((group) => intersectionObserver?.observe(group.root))
    }

    const loaderFinished = () =>
      !document.documentElement.classList.contains("is-page-loading") &&
      !document.querySelector(".page-loader")

    const waitForLoader = () => {
      if (loaderFinished()) {
        window.requestAnimationFrame(startMotion)
        return
      }

      loaderObserver = new MutationObserver(() => {
        if (!loaderFinished()) return
        loaderObserver?.disconnect()
        loaderObserver = null
        window.requestAnimationFrame(startMotion)
      })

      loaderObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
      })
      loaderObserver.observe(document.body, {
        childList: true,
        subtree: true,
      })

      safetyTimer = window.setTimeout(startMotion, 6500)
    }

    const frame = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(waitForLoader)
    })

    return () => {
      window.cancelAnimationFrame(frame)
      if (safetyTimer) window.clearTimeout(safetyTimer)
      loaderObserver?.disconnect()
      intersectionObserver?.disconnect()
      cleanupGroups(groups)
      page.classList.remove("resources-motion-enabled")
    }
  }, [])

  return null
}