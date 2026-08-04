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

const ITEM_CLASS = "partners-motion-item"
const VISIBLE_CLASS = "partners-motion-item--visible"
const VARIANT_PREFIX = "partners-motion-item--"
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

function addSectionHeading(groups: MotionGroup[], section: HTMLElement) {
  const heading = asElement(section.querySelector(".partners-section-heading"))
  const group = createGroup(heading)
  if (!group || !heading) return

  addItem(group, asElement(heading.querySelector(".partners-eyebrow")), "left", 0, 580)
  addItem(group, asElement(heading.querySelector("h2")), "up", 75, 750)
  addItem(group, asElement(heading.querySelector(":scope > p")), "right", 150, 650)
  groups.push(group)
}

function discoverGroups(page: HTMLElement): MotionGroup[] {
  const groups: MotionGroup[] = []

  // Hero copy and visual details enter independently.
  const hero = asElement(page.querySelector(".partners-hero"))
  const heroInner = asElement(hero?.querySelector(".partners-hero__inner"))
  const heroGroup = createGroup(heroInner)

  if (heroGroup && heroInner) {
    addItem(heroGroup, asElement(heroInner.querySelector(".partners-hero__copy .partners-eyebrow")), "left", 0, 580)
    addItem(heroGroup, asElement(heroInner.querySelector(".partners-hero__copy h1")), "up", 75, 790)
    addItem(heroGroup, asElement(heroInner.querySelector(".partners-hero__description")), "up", 165, 680)
    addItems(heroGroup, queryAll(heroInner, ".partners-hero__actions > *"), {
      startDelay: 245,
      stagger: 75,
      duration: 600,
    })
    addItems(heroGroup, queryAll(heroInner, ".partners-hero__signals > div"), {
      startDelay: 350,
      stagger: 70,
      duration: 580,
    })
    addItem(heroGroup, asElement(heroInner.querySelector(".partners-hero__visual")), "scale", 115, 860)
    addItem(heroGroup, asElement(heroInner.querySelector(".partners-hero__image-label")), "right", 430, 580)
    addItem(heroGroup, asElement(heroInner.querySelector(".partners-hero__image-caption")), "up", 500, 640)
    addItem(heroGroup, asElement(heroInner.querySelector(".partners-hero__vertical-label")), "right", 570, 560)
    groups.push(heroGroup)
  }

  // Collaboration model introduction.
  const model = asElement(page.querySelector(".partners-model"))
  const modelIntro = asElement(model?.querySelector(".partners-model__intro"))
  const modelIntroGroup = createGroup(modelIntro)

  if (modelIntroGroup && modelIntro) {
    addItem(modelIntroGroup, asElement(modelIntro.querySelector(".partners-eyebrow")), "left", 0, 580)
    addItem(modelIntroGroup, asElement(modelIntro.querySelector("h2")), "up", 75, 740)
    addItem(modelIntroGroup, asElement(modelIntro.querySelector(":scope > p")), "up", 150, 640)

    const summary = asElement(modelIntro.querySelector(".partners-model__summary"))
    addItem(modelIntroGroup, summary, "scale", 225, 650)
    if (summary) {
      addItem(modelIntroGroup, asElement(summary.querySelector("span")), "left", 310, 540)
      addItem(modelIntroGroup, asElement(summary.querySelector("p")), "up", 365, 560)
    }
    groups.push(modelIntroGroup)
  }

  // Each collaboration role is revealed from its number through its arrow.
  const modelList = asElement(model?.querySelector(".partners-model__list"))
  const modelListGroup = createGroup(modelList)

  if (modelListGroup && modelList) {
    queryAll(modelList, ".partners-model__row").forEach((row, index) => {
      const baseDelay = index * 100
      addItem(modelListGroup, asElement(row.querySelector(".partners-model__number")), "left", baseDelay, 560)
      addItem(modelListGroup, asElement(row.querySelector(".partners-model__icon")), "scale", baseDelay + 50, 580)
      addItem(modelListGroup, asElement(row.querySelector("h3")), "up", baseDelay + 100, 640)
      addItem(modelListGroup, asElement(row.querySelector("p")), "up", baseDelay + 155, 610)
      addItem(modelListGroup, asElement(row.querySelector(".partners-model__arrow")), "right", baseDelay + 205, 540)
    })
    groups.push(modelListGroup)
  }

  // Partner network heading.
  const ecosystem = asElement(page.querySelector(".partners-ecosystem"))
  if (ecosystem) addSectionHeading(groups, ecosystem)

  // Every partner entry gets its own trigger and internal sequence.
  queryAll(ecosystem ?? page, ".partners-ecosystem__directory > .partners-ecosystem__partner").forEach(
    (partner, index) => {
      const partnerGroup = createGroup(partner)
      if (!partnerGroup) return

      addItem(partnerGroup, asElement(partner.querySelector(".partners-ecosystem__index")), "left", 0, 540)
      addItem(partnerGroup, asElement(partner.querySelector(".partners-ecosystem__logo-stage")), "scale", 70, 760)
      addItem(partnerGroup, asElement(partner.querySelector(".partners-ecosystem__meta > p")), "up", 165, 540)
      addItem(partnerGroup, asElement(partner.querySelector(".partners-ecosystem__meta h3")), "up", 220, 650)
      addItem(partnerGroup, asElement(partner.querySelector(".partners-ecosystem__meta > span")), "up", 285, 580)
      addItem(
        partnerGroup,
        asElement(partner.querySelector(".partners-ecosystem__marker")),
        index % 2 === 0 ? "right" : "left",
        340,
        520,
      )
      groups.push(partnerGroup)
    },
  )

  // Collaboration process heading.
  const process = asElement(page.querySelector(".partners-process"))
  if (process) addSectionHeading(groups, process)

  // Timeline steps animate by node, title, and explanation.
  const timeline = asElement(process?.querySelector(".partners-process__timeline"))
  const timelineGroup = createGroup(timeline)

  if (timelineGroup && timeline) {
    queryAll(timeline, ":scope > li").forEach((step, index) => {
      const baseDelay = index * 125
      addItem(timelineGroup, asElement(step.querySelector(".partners-process__node")), "scale", baseDelay, 620)
      addItem(timelineGroup, asElement(step.querySelector("h3")), "up", baseDelay + 70, 640)
      addItem(timelineGroup, asElement(step.querySelector("p")), "up", baseDelay + 135, 600)
    })
    groups.push(timelineGroup)
  }

  // Partnership inquiry panel components.
  const processCta = asElement(process?.querySelector(".partners-process__cta"))
  const processCtaGroup = createGroup(processCta)

  if (processCtaGroup && processCta) {
    const copy = asElement(processCta.querySelector(":scope > div"))
    addItem(processCtaGroup, asElement(copy?.querySelector(".partners-process__cta-icon")), "scale", 0, 580)
    addItem(processCtaGroup, asElement(copy?.querySelector("p")), "left", 70, 560)
    addItem(processCtaGroup, asElement(copy?.querySelector("strong")), "up", 130, 640)
    addItem(processCtaGroup, asElement(processCta.querySelector(".partners-secondary-button")), "right", 205, 600)
    groups.push(processCtaGroup)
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
    element.style.setProperty("--partners-motion-delay", `${delay}ms`)
    element.style.setProperty("--partners-motion-duration", `${duration}ms`)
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
      element.style.removeProperty("--partners-motion-delay")
      element.style.removeProperty("--partners-motion-duration")
    })
  }, longestAnimation + 100)
}

function cleanupGroups(groups: MotionGroup[]) {
  groups.forEach((group) => {
    if (group.cleanupTimer) window.clearTimeout(group.cleanupTimer)
    group.items.forEach(({ element }) => {
      element.classList.remove(...MOTION_CLASSES)
      element.style.removeProperty("--partners-motion-delay")
      element.style.removeProperty("--partners-motion-duration")
    })
  })
}

export function PartnersEntranceMotion() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const page = document.querySelector<HTMLElement>(".partners-page")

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
      page.classList.add("partners-motion-enabled")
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
      page.classList.remove("partners-motion-enabled")
    }
  }, [])

  return null
}