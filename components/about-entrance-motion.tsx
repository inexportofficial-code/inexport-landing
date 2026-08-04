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

const ITEM_CLASS = "about-motion-item"
const VISIBLE_CLASS = "about-motion-item--visible"
const VARIANT_PREFIX = "about-motion-item--"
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

  const journeyTitle = asElement(ctaInner.querySelector(".site-cta__journey > p"))
  addItem(group, journeyTitle, "right", 205, 560)
  addItems(group, queryAll(ctaInner, ".site-cta__journey > div > span"), {
    variant: "up",
    startDelay: 260,
    stagger: 62,
    duration: 560,
  })
  addItems(group, queryAll(ctaInner, ".site-cta__actions > *"), {
    variant: "up",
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

  // Hero copy, actions, signals, and visual details enter independently.
  const hero = asElement(page.querySelector(".about-hero"))
  const heroInner = asElement(hero?.querySelector(".about-hero__inner"))
  const heroGroup = createGroup(heroInner)

  if (heroGroup && heroInner) {
    addItem(heroGroup, asElement(heroInner.querySelector(".about-hero__copy .about-eyebrow")), "left", 0, 580)
    addItem(heroGroup, asElement(heroInner.querySelector(".about-hero__copy h1")), "up", 75, 790)
    addItem(heroGroup, asElement(heroInner.querySelector(".about-hero__description")), "up", 165, 680)
    addItems(heroGroup, queryAll(heroInner, ".about-hero__actions > *"), {
      startDelay: 245,
      stagger: 75,
      duration: 600,
    })
    addItems(heroGroup, queryAll(heroInner, ".about-hero__signals > div"), {
      startDelay: 350,
      stagger: 70,
      duration: 580,
    })
    addItem(heroGroup, asElement(heroInner.querySelector(".about-hero__visual")), "scale", 115, 860)
    addItem(heroGroup, asElement(heroInner.querySelector(".about-hero__image-label")), "right", 430, 580)
    addItem(heroGroup, asElement(heroInner.querySelector(".about-hero__image-caption")), "up", 500, 640)
    addItem(heroGroup, asElement(heroInner.querySelector(".about-hero__vertical-label")), "right", 570, 560)
    groups.push(heroGroup)
  }

  // Why INEXPORT introduction.
  const gaps = asElement(page.querySelector(".about-gaps"))
  const gapsIntro = asElement(gaps?.querySelector(".about-gaps__intro"))
  const gapsIntroGroup = createGroup(gapsIntro)

  if (gapsIntroGroup && gapsIntro) {
    addItem(gapsIntroGroup, asElement(gapsIntro.querySelector(".about-eyebrow")), "left", 0, 570)
    addItem(gapsIntroGroup, asElement(gapsIntro.querySelector("h2")), "up", 75, 750)
    addItem(gapsIntroGroup, asElement(gapsIntro.querySelector(":scope > p")), "up", 150, 640)

    const summary = asElement(gapsIntro.querySelector(".about-gaps__summary"))
    addItem(gapsIntroGroup, summary, "scale", 225, 620)
    if (summary) {
      addItem(gapsIntroGroup, asElement(summary.querySelector("svg")), "scale", 300, 540)
      addItem(gapsIntroGroup, asElement(summary.querySelector("span")), "up", 350, 550)
    }
    groups.push(gapsIntroGroup)
  }

  // Each gap row reveals its number, icon, copy, and directional marker.
  queryAll(gaps ?? page, ".about-gaps__list > .about-gap-row").forEach((row) => {
    const rowGroup = createGroup(row)
    if (!rowGroup) return

    addItem(rowGroup, asElement(row.querySelector(".about-gap-row__number")), "left", 0, 540)
    addItem(rowGroup, asElement(row.querySelector(".about-gap-row__icon")), "scale", 55, 580)
    addItem(rowGroup, asElement(row.querySelector("h3")), "up", 110, 640)
    addItem(rowGroup, asElement(row.querySelector("p")), "up", 170, 610)
    addItem(rowGroup, asElement(row.querySelector(".about-gap-row__arrow")), "right", 230, 540)
    groups.push(rowGroup)
  })

  // Mission heading is revealed independently from its stage.
  const mission = asElement(page.querySelector(".about-mission"))
  const missionHeading = asElement(mission?.querySelector(".about-mission__heading"))
  const missionHeadingGroup = createGroup(missionHeading)

  if (missionHeadingGroup && missionHeading) {
    addItem(missionHeadingGroup, asElement(missionHeading.querySelector(".about-eyebrow")), "left", 0, 570)
    addItem(missionHeadingGroup, asElement(missionHeading.querySelector("h2")), "up", 75, 760)
    addItem(missionHeadingGroup, asElement(missionHeading.querySelector(":scope > p")), "right", 155, 650)
    groups.push(missionHeadingGroup)
  }

  // Mission statement and journey items enter in a calm sequence.
  const missionStage = asElement(mission?.querySelector(".about-mission__stage"))
  const missionStageGroup = createGroup(missionStage)

  if (missionStageGroup && missionStage) {
    const statement = asElement(missionStage.querySelector(".about-mission__statement"))
    addItem(missionStageGroup, statement, "left", 0, 760)
    addItem(missionStageGroup, asElement(statement?.querySelector("p")), "left", 85, 560)
    addItem(missionStageGroup, asElement(statement?.querySelector("strong")), "up", 150, 700)

    queryAll(missionStage, ".about-mission__journey > li").forEach((item, index) => {
      const baseDelay = 245 + index * 92
      addItem(missionStageGroup, item, "right", baseDelay, 650)
      addItem(missionStageGroup, asElement(item.querySelector("span")), "scale", baseDelay + 45, 520)
      addItem(missionStageGroup, asElement(item.querySelector("p")), "up", baseDelay + 90, 560)
      addItem(missionStageGroup, asElement(item.querySelector("svg")), "scale", baseDelay + 135, 500)
    })
    groups.push(missionStageGroup)
  }

  // Principles heading.
  const principles = asElement(page.querySelector(".about-principles"))
  const principlesHeading = asElement(principles?.querySelector(".about-section-heading"))
  const principlesHeadingGroup = createGroup(principlesHeading)

  if (principlesHeadingGroup && principlesHeading) {
    addItem(principlesHeadingGroup, asElement(principlesHeading.querySelector(".about-eyebrow")), "left", 0, 570)
    addItem(principlesHeadingGroup, asElement(principlesHeading.querySelector("h2")), "up", 75, 750)
    addItem(principlesHeadingGroup, asElement(principlesHeading.querySelector(":scope > p")), "right", 150, 650)
    groups.push(principlesHeadingGroup)
  }

  // Each principle card receives its own trigger and internal sequence.
  queryAll(principles ?? page, ".about-principles__list > .about-principle").forEach(
    (principle, index) => {
      const principleGroup = createGroup(principle)
      if (!principleGroup) return

      const topline = asElement(principle.querySelector(".about-principle__topline"))
      addItem(principleGroup, topline, index % 2 === 0 ? "left" : "right", 0, 620)
      addItem(principleGroup, asElement(topline?.querySelector("span")), "left", 65, 520)
      addItem(principleGroup, asElement(topline?.querySelector("svg")), "scale", 110, 560)
      addItem(principleGroup, asElement(principle.querySelector("h3")), "up", 175, 650)
      addItem(principleGroup, asElement(principle.querySelector(":scope > p")), "up", 240, 610)
      groups.push(principleGroup)
    },
  )

  addSharedCta(groups, page)
  addFooter(groups, page)

  return groups.filter((group) => group.items.length > 0)
}

function prepareGroup(group: MotionGroup) {
  group.items.forEach(({ element, variant, delay, duration }) => {
    element.classList.add(ITEM_CLASS, `${VARIANT_PREFIX}${variant}`)
    element.style.setProperty("--about-motion-delay", `${delay}ms`)
    element.style.setProperty("--about-motion-duration", `${duration}ms`)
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
      element.style.removeProperty("--about-motion-delay")
      element.style.removeProperty("--about-motion-duration")
    })
  }, longestAnimation + 100)
}

function cleanupGroups(groups: MotionGroup[]) {
  groups.forEach((group) => {
    if (group.cleanupTimer) window.clearTimeout(group.cleanupTimer)
    group.items.forEach(({ element }) => {
      element.classList.remove(...MOTION_CLASSES)
      element.style.removeProperty("--about-motion-delay")
      element.style.removeProperty("--about-motion-duration")
    })
  })
}

export function AboutEntranceMotion() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const page = document.querySelector<HTMLElement>(".about-page")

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
      page.classList.add("about-motion-enabled")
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
      page.classList.remove("about-motion-enabled")
    }
  }, [])

  return null
}