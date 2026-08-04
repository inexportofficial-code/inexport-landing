"use client"

import { useEffect } from "react"

type MotionVariant = "up" | "left" | "right" | "scale" | "line"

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

const ITEM_CLASS = "services-motion-item"
const VISIBLE_CLASS = "services-motion-item--visible"
const VARIANT_PREFIX = "services-motion-item--"
const MOTION_CLASSES = [
  ITEM_CLASS,
  VISIBLE_CLASS,
  `${VARIANT_PREFIX}up`,
  `${VARIANT_PREFIX}left`,
  `${VARIANT_PREFIX}right`,
  `${VARIANT_PREFIX}scale`,
  `${VARIANT_PREFIX}line`,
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

function addSectionHeading(groups: MotionGroup[], section: HTMLElement) {
  const heading = asElement(section.querySelector(".services-section-heading"))
  const group = createGroup(heading)
  if (!group || !heading) return

  addItem(group, asElement(heading.querySelector(".services-eyebrow")), "left", 0, 580)
  addItem(group, asElement(heading.querySelector("h2")), "up", 75, 740)
  addItem(group, asElement(heading.querySelector(":scope > p")), "up", 150, 650)
  groups.push(group)
}

function discoverGroups(page: HTMLElement): MotionGroup[] {
  const groups: MotionGroup[] = []

  // Hero copy and visual details enter independently.
  const hero = asElement(page.querySelector(".services-hero"))
  const heroInner = asElement(hero?.querySelector(".services-hero__inner"))
  const heroGroup = createGroup(heroInner)
  if (heroGroup && heroInner) {
    addItem(heroGroup, asElement(heroInner.querySelector(".services-hero__copy .services-eyebrow")), "left", 0, 580)
    addItem(heroGroup, asElement(heroInner.querySelector(".services-hero__copy h1")), "up", 75, 790)
    addItem(heroGroup, asElement(heroInner.querySelector(".services-hero__description")), "up", 165, 680)
    addItems(heroGroup, queryAll(heroInner, ".services-hero__actions > *"), {
      startDelay: 245,
      stagger: 75,
      duration: 600,
    })
    addItems(heroGroup, queryAll(heroInner, ".services-hero__signals > div"), {
      startDelay: 350,
      stagger: 70,
      duration: 580,
    })
    addItem(heroGroup, asElement(heroInner.querySelector(".services-hero__visual")), "scale", 115, 860)
    addItem(heroGroup, asElement(heroInner.querySelector(".services-hero__image-label")), "right", 430, 580)
    addItem(heroGroup, asElement(heroInner.querySelector(".services-hero__image-caption")), "up", 500, 640)
    addItem(heroGroup, asElement(heroInner.querySelector(".services-hero__vertical-label")), "right", 570, 560)
    groups.push(heroGroup)
  }

  // Self-service versus human support heading.
  const compare = asElement(page.querySelector(".services-compare"))
  if (compare) addSectionHeading(groups, compare)

  // Comparison stage: both sides, their contents, and connector enter in sequence.
  const compareStage = asElement(compare?.querySelector(".services-compare__stage"))
  const compareGroup = createGroup(compareStage)
  if (compareGroup && compareStage) {
    const platform = asElement(compareStage.querySelector(".services-compare__platform"))
    const human = asElement(compareStage.querySelector(".services-compare__human"))
    const connector = asElement(compareStage.querySelector(".services-compare__connector"))

    addItem(compareGroup, platform, "left", 0, 760)
    if (platform) {
      addItem(compareGroup, asElement(platform.querySelector(".services-compare__label")), "up", 115, 560)
      addItems(compareGroup, queryAll(platform, "li"), {
        startDelay: 185,
        stagger: 58,
        duration: 560,
      })
      addItem(compareGroup, asElement(platform.querySelector(".services-inline-link")), "up", 420, 580)
    }

    addItem(compareGroup, connector, "scale", 160, 620)
    if (connector) {
      addItems(compareGroup, directChildren(connector), {
        variant: "line",
        startDelay: 230,
        stagger: 65,
        duration: 520,
      })
    }

    addItem(compareGroup, human, "right", 135, 760)
    if (human) {
      addItem(compareGroup, asElement(human.querySelector(".services-compare__label")), "up", 250, 560)
      addItem(compareGroup, asElement(human.querySelector(":scope > p")), "up", 320, 600)
      addItem(compareGroup, asElement(human.querySelector(".services-human-button")), "up", 400, 580)
    }

    groups.push(compareGroup)
  }

  // Services list heading.
  const offerings = asElement(page.querySelector(".services-offerings"))
  if (offerings) addSectionHeading(groups, offerings)

  // Every service row is composed independently: number, title, description, and arrow.
  const offeringsList = asElement(offerings?.querySelector(".services-offerings__list"))
  const offeringsGroup = createGroup(offeringsList)
  if (offeringsGroup && offeringsList) {
    queryAll(offeringsList, ".services-offerings__row").forEach((row, index) => {
      const baseDelay = index * 95
      addItem(offeringsGroup, asElement(row.querySelector(".services-offerings__number")), "left", baseDelay, 580)
      addItem(offeringsGroup, asElement(row.querySelector(".services-offerings__title")), "up", baseDelay + 55, 640)
      addItem(offeringsGroup, asElement(row.querySelector(":scope > p")), "up", baseDelay + 105, 620)
      addItem(offeringsGroup, asElement(row.querySelector(".services-offerings__arrow")), "right", baseDelay + 150, 560)
    })
    groups.push(offeringsGroup)
  }

  // Scope heading and each principle.
  const scope = asElement(page.querySelector(".services-scope"))
  if (scope) addSectionHeading(groups, scope)

  const principles = asElement(scope?.querySelector(".services-scope__principles"))
  const principlesGroup = createGroup(principles)
  if (principlesGroup && principles) {
    queryAll(principles, ":scope > article").forEach((article, index) => {
      const baseDelay = index * 105
      addItem(principlesGroup, asElement(article.querySelector(":scope > span")), "left", baseDelay, 560)
      addItem(principlesGroup, asElement(article.querySelector("h3")), "up", baseDelay + 60, 640)
      addItem(principlesGroup, asElement(article.querySelector("p")), "up", baseDelay + 120, 620)
    })
    groups.push(principlesGroup)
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
    element.style.setProperty("--services-motion-delay", `${delay}ms`)
    element.style.setProperty("--services-motion-duration", `${duration}ms`)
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
      element.style.removeProperty("--services-motion-delay")
      element.style.removeProperty("--services-motion-duration")
    })
  }, longestAnimation + 100)
}

function cleanupGroups(groups: MotionGroup[]) {
  groups.forEach((group) => {
    if (group.cleanupTimer) window.clearTimeout(group.cleanupTimer)
    group.items.forEach(({ element }) => {
      element.classList.remove(...MOTION_CLASSES)
      element.style.removeProperty("--services-motion-delay")
      element.style.removeProperty("--services-motion-duration")
    })
  })
}

export function ServicesEntranceMotion() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const page = document.querySelector<HTMLElement>(".services-page")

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
      page.classList.add("services-motion-enabled")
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
      page.classList.remove("services-motion-enabled")
    }
  }, [])

  return null
}