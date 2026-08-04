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

const ITEM_CLASS = "insight-motion-item"
const VISIBLE_CLASS = "insight-motion-item--visible"
const VARIANT_PREFIX = "insight-motion-item--"
const MOTION_CLASSES = [
  ITEM_CLASS,
  VISIBLE_CLASS,
  `${VARIANT_PREFIX}up`,
  `${VARIANT_PREFIX}left`,
  `${VARIANT_PREFIX}right`,
  `${VARIANT_PREFIX}scale`,
]

const DEFAULT_DURATION = 700
const DEFAULT_STAGGER = 72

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

function discoverGroups(page: HTMLElement): MotionGroup[] {
  const groups: MotionGroup[] = []

  // Hero copy, content categories, and featured article enter independently.
  const hero = asElement(page.querySelector(".insight-hero"))
  const heroInner = asElement(hero?.querySelector(".insight-hero__inner"))
  const heroGroup = createGroup(heroInner)

  if (heroGroup && heroInner) {
    addItem(heroGroup, asElement(heroInner.querySelector(".insight-hero__copy .insight-kicker")), "left", 0, 580)
    addItem(heroGroup, asElement(heroInner.querySelector(".insight-hero__copy h1")), "up", 75, 790)
    addItem(heroGroup, asElement(heroInner.querySelector(".insight-hero__copy > p")), "up", 165, 680)
    addItems(heroGroup, queryAll(heroInner, ".insight-hero__stats > div"), {
      startDelay: 255,
      stagger: 72,
      duration: 590,
    })

    const featured = asElement(
      heroInner.querySelector(".insight-hero__featured, .insight-hero__empty-visual"),
    )
    addItem(heroGroup, featured, "scale", 115, 870)

    if (featured?.classList.contains("insight-hero__featured")) {
      addItem(heroGroup, asElement(featured.querySelector(".insight-hero__featured-meta")), "up", 300, 560)
      addItem(heroGroup, asElement(featured.querySelector(".insight-hero__featured-copy h2")), "up", 370, 680)
      addItem(heroGroup, asElement(featured.querySelector(".insight-hero__featured-copy > p")), "up", 440, 620)
      addItem(heroGroup, asElement(featured.querySelector(".insight-hero__featured-footer")), "up", 510, 590)
    }

    groups.push(heroGroup)
  }

  // Library heading.
  const library = asElement(page.querySelector(".insight-library"))
  const libraryHeading = asElement(library?.querySelector(".insight-library__heading"))
  const headingGroup = createGroup(libraryHeading)

  if (headingGroup && libraryHeading) {
    addItem(headingGroup, asElement(libraryHeading.querySelector(".insight-kicker")), "left", 0, 580)
    addItem(headingGroup, asElement(libraryHeading.querySelector("h2")), "up", 75, 750)
    addItem(headingGroup, asElement(libraryHeading.querySelector(":scope > p")), "right", 150, 650)
    groups.push(headingGroup)
  }

  // Search, filters, categories, and results summary.
  const explorer = asElement(library?.querySelector(".insight-explorer"))
  const controlsGroup = createGroup(explorer)

  if (controlsGroup && explorer) {
    addItem(controlsGroup, asElement(explorer.querySelector(".insight-search")), "left", 0, 650)
    addItems(controlsGroup, queryAll(explorer, ".insight-toolbar__selects > *"), {
      variant: "right",
      startDelay: 70,
      stagger: 65,
      duration: 610,
    })
    addItems(controlsGroup, queryAll(explorer, ".insight-category-bar > button"), {
      startDelay: 170,
      stagger: 55,
      duration: 560,
    })
    addItem(controlsGroup, asElement(explorer.querySelector(".insight-results-bar")), "up", 390, 560)
    groups.push(controlsGroup)
  }

  // Featured result: media first, followed by each editorial detail.
  const featureCard = asElement(explorer?.querySelector(".insight-feature-card"))
  const featureGroup = createGroup(featureCard)

  if (featureGroup && featureCard) {
    addItem(featureGroup, asElement(featureCard.querySelector(".insight-feature-card__media")), "left", 0, 800)
    addItem(featureGroup, asElement(featureCard.querySelector(".insight-card__date")), "up", 105, 540)
    addItem(featureGroup, asElement(featureCard.querySelector(".insight-feature-card__content h3")), "up", 165, 700)
    addItem(featureGroup, asElement(featureCard.querySelector(".insight-feature-card__content > p")), "up", 230, 620)
    addItems(featureGroup, queryAll(featureCard, ".insight-card__tags > *"), {
      startDelay: 300,
      stagger: 48,
      duration: 520,
    })
    addItem(featureGroup, asElement(featureCard.querySelector(".insight-feature-card__footer")), "up", 420, 580)
    groups.push(featureGroup)
  }

  // Every article card gets its own viewport trigger and internal stagger.
  queryAll(explorer ?? page, ".insight-card-grid > .insight-card").forEach((card, index) => {
    const cardGroup = createGroup(card)
    if (!cardGroup) return

    const sideVariant: MotionVariant = index % 2 === 0 ? "left" : "right"
    addItem(cardGroup, asElement(card.querySelector(".insight-card__media")), "scale", 0, 740)
    addItem(cardGroup, asElement(card.querySelector(".insight-card__date")), sideVariant, 80, 520)
    addItem(cardGroup, asElement(card.querySelector(".insight-card__content h3")), "up", 135, 650)
    addItem(cardGroup, asElement(card.querySelector(".insight-card__content > p")), "up", 195, 590)
    addItem(cardGroup, asElement(card.querySelector(".insight-card__footer")), "up", 255, 560)
    groups.push(cardGroup)
  })

  // Empty state, when the CMS has no matching content on first render.
  const emptyState = asElement(explorer?.querySelector(".insight-empty-state"))
  const emptyGroup = createGroup(emptyState)
  if (emptyGroup && emptyState) {
    addItem(emptyGroup, asElement(emptyState.querySelector(":scope > div")), "scale", 0, 580)
    addItem(emptyGroup, asElement(emptyState.querySelector("h3")), "up", 70, 620)
    addItem(emptyGroup, asElement(emptyState.querySelector("p")), "up", 130, 580)
    addItem(emptyGroup, asElement(emptyState.querySelector("button")), "up", 190, 560)
    groups.push(emptyGroup)
  }

  // Final CTA components.
  const finalCta = asElement(page.querySelector(".site-cta"))
  const ctaGroup = createGroup(finalCta)
  if (ctaGroup && finalCta) {
    addItem(ctaGroup, asElement(finalCta.querySelector(".site-cta__eyebrow")), "left", 0, 560)
    addItem(ctaGroup, asElement(finalCta.querySelector(".site-cta__copy h2")), "up", 65, 740)
    addItem(ctaGroup, asElement(finalCta.querySelector(".site-cta__description")), "up", 135, 640)
    addItem(ctaGroup, asElement(finalCta.querySelector(".site-cta__journey > p")), "right", 110, 560)
    addItems(ctaGroup, queryAll(finalCta, ".site-cta__journey span"), {
      startDelay: 180,
      stagger: 58,
      duration: 540,
    })
    addItems(ctaGroup, queryAll(finalCta, ".site-cta__actions > *"), {
      variant: "right",
      startDelay: 315,
      stagger: 72,
      duration: 600,
    })
    groups.push(ctaGroup)
  }

  // Footer components.
  const footer = asElement(page.querySelector(".site-footer"))
  const footerGroup = createGroup(footer)
  if (footerGroup && footer) {
    addItem(footerGroup, asElement(footer.querySelector(".site-footer__brand-column")), "left", 0, 720)
    addItems(footerGroup, queryAll(footer, ".site-footer__link-group"), {
      startDelay: 90,
      stagger: 68,
      duration: 620,
    })
    addItem(footerGroup, asElement(footer.querySelector(".site-footer__contact-intro")), "left", 260, 600)
    addItems(footerGroup, queryAll(footer, ".site-footer__contact-item"), {
      variant: "right",
      startDelay: 300,
      stagger: 55,
      duration: 580,
    })
    addItems(footerGroup, directChildren(asElement(footer.querySelector(".site-footer__bottom"))), {
      variant: (index) => (index === 0 ? "left" : "right"),
      startDelay: 410,
      stagger: 70,
      duration: 580,
    })
    groups.push(footerGroup)
  }

  return groups.filter((group) => group.items.length > 0)
}

function prepareGroup(group: MotionGroup) {
  group.items.forEach(({ element, variant, delay, duration }) => {
    element.classList.add(ITEM_CLASS, `${VARIANT_PREFIX}${variant}`)
    element.style.setProperty("--insight-motion-delay", `${delay}ms`)
    element.style.setProperty("--insight-motion-duration", `${duration}ms`)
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
      element.style.removeProperty("--insight-motion-delay")
      element.style.removeProperty("--insight-motion-duration")
    })
  }, longestAnimation + 100)
}

function cleanupGroups(groups: MotionGroup[]) {
  groups.forEach((group) => {
    if (group.cleanupTimer) window.clearTimeout(group.cleanupTimer)
    group.items.forEach(({ element }) => {
      element.classList.remove(...MOTION_CLASSES)
      element.style.removeProperty("--insight-motion-delay")
      element.style.removeProperty("--insight-motion-duration")
    })
  })
}

export function InsightEntranceMotion() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const page = document.querySelector<HTMLElement>(".insight-page")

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
      page.classList.add("insight-motion-enabled")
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

      // Fail-safe: content can never remain hidden if the loader is interrupted.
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
      page.classList.remove("insight-motion-enabled")
    }
  }, [])

  return null
}