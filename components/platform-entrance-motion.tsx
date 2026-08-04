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

const ITEM_CLASS = "platform-motion-item"
const VISIBLE_CLASS = "platform-motion-item--visible"
const VARIANT_PREFIX = "platform-motion-item--"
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
const DEFAULT_STAGGER = 78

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
  const heading = asElement(section.querySelector(".platform-section-heading"))
  const group = createGroup(heading)
  if (!group || !heading) return

  addItem(group, asElement(heading.querySelector(".platform-eyebrow")), "left", 0, 580)
  addItem(group, asElement(heading.querySelector("h2")), "up", 70, 740)
  addItem(group, asElement(heading.querySelector(":scope > p")), "up", 145, 660)
  groups.push(group)
}

function discoverGroups(page: HTMLElement): MotionGroup[] {
  const groups: MotionGroup[] = []

  // Hero components enter independently after the locked page loader exits.
  const hero = asElement(page.querySelector(".platform-hero"))
  const heroInner = asElement(hero?.querySelector(".platform-hero__inner"))
  const heroGroup = createGroup(heroInner)
  if (heroGroup && heroInner) {
    addItem(heroGroup, asElement(heroInner.querySelector(".platform-hero__copy .platform-eyebrow")), "left", 0, 580)
    addItem(heroGroup, asElement(heroInner.querySelector("h1")), "up", 70, 780)
    addItem(heroGroup, asElement(heroInner.querySelector(".platform-hero__description")), "up", 155, 680)
    addItems(heroGroup, queryAll(heroInner, ".platform-hero__actions > *"), {
      startDelay: 235,
      stagger: 72,
      duration: 600,
    })
    addItems(heroGroup, queryAll(heroInner, ".platform-hero__flow > div"), {
      startDelay: 340,
      stagger: 68,
      duration: 580,
    })
    addItem(heroGroup, asElement(heroInner.querySelector(".platform-hero__visual")), "scale", 105, 860)
    addItem(heroGroup, asElement(heroInner.querySelector(".platform-hero__visual-topline")), "right", 430, 580)
    addItem(heroGroup, asElement(heroInner.querySelector(".platform-hero__visual-caption")), "up", 500, 640)
    groups.push(heroGroup)
  }

  // Core product heading and each workspace component.
  const pillars = asElement(page.querySelector(".platform-pillars"))
  const pillarsSection = asElement(pillars?.closest("section"))
  if (pillarsSection) addSectionHeading(groups, pillarsSection)

  const pillarsGroup = createGroup(pillars)
  if (pillarsGroup && pillars) {
    addItems(pillarsGroup, queryAll(pillars, ".platform-pillar-card"), {
      variant: (index) => (index === 0 ? "left" : index === 2 ? "right" : "up"),
      startDelay: 0,
      stagger: 110,
      duration: 760,
    })
    groups.push(pillarsGroup)
  }

  // Export readiness copy, dashboard, and each focus row.
  const readiness = asElement(page.querySelector("#export-readiness"))
  const readinessLayout = asElement(readiness?.querySelector(".platform-workspace__layout"))
  const readinessGroup = createGroup(readinessLayout)
  if (readinessGroup && readinessLayout) {
    addItem(readinessGroup, asElement(readinessLayout.querySelector(".platform-workspace__copy .platform-eyebrow")), "left", 0, 580)
    addItem(readinessGroup, asElement(readinessLayout.querySelector(".platform-workspace__copy h2")), "up", 70, 740)
    addItem(readinessGroup, asElement(readinessLayout.querySelector(".platform-workspace__copy > p:last-child")), "up", 145, 650)
    addItem(readinessGroup, asElement(readinessLayout.querySelector(".platform-readiness-board")), "right", 90, 800)
    addItem(readinessGroup, asElement(readinessLayout.querySelector(".platform-readiness-board__topline")), "up", 250, 560)
    addItems(readinessGroup, queryAll(readinessLayout, ".platform-readiness-board__row"), {
      startDelay: 310,
      stagger: 62,
      duration: 560,
    })
    groups.push(readinessGroup)
  }

  // Sourcing heading, connected line, and each process step.
  const sourcing = asElement(page.querySelector("#sourcing-matchmaking"))
  if (sourcing) addSectionHeading(groups, sourcing)

  const process = asElement(sourcing?.querySelector(".platform-process"))
  const processGroup = createGroup(process)
  if (processGroup && process) {
    addItem(processGroup, process, "scale", 0, 760)
    addItem(processGroup, asElement(process.querySelector(".platform-process__line")), "line", 125, 900)
    addItems(processGroup, queryAll(process, ".platform-process__step"), {
      startDelay: 175,
      stagger: 92,
      duration: 650,
    })
    groups.push(processGroup)
  }

  // Deal lifecycle heading, tabs, summary, and workspace preview.
  const deal = asElement(page.querySelector("#deal-export-workspace"))
  if (deal) addSectionHeading(groups, deal)

  const preview = asElement(deal?.querySelector(".platform-preview"))
  const previewGroup = createGroup(preview)
  if (previewGroup && preview) {
    addItems(previewGroup, queryAll(preview, ".platform-preview__tabs button"), {
      startDelay: 0,
      stagger: 52,
      duration: 540,
    })
    addItem(previewGroup, asElement(preview.querySelector(".platform-preview__summary")), "left", 180, 760)
    addItem(previewGroup, asElement(preview.querySelector(".platform-preview__workspace-wrap")), "right", 240, 800)
    groups.push(previewGroup)
  }

  // Role tabs and initial journey panel.
  const roleSection = asElement(page.querySelector("#role-journey"))
  if (roleSection) addSectionHeading(groups, roleSection)

  const roleTabs = asElement(roleSection?.querySelector(".platform-role-tabs"))
  const roleGroup = createGroup(roleTabs)
  if (roleGroup && roleTabs) {
    addItems(roleGroup, queryAll(roleTabs, ".platform-role-tabs__nav button"), {
      startDelay: 0,
      stagger: 72,
      duration: 560,
    })
    addItem(roleGroup, asElement(roleTabs.querySelector(".platform-role-tabs__summary")), "left", 180, 720)
    addItems(roleGroup, queryAll(roleTabs, ".platform-role-tabs__steps > li"), {
      variant: "right",
      startDelay: 230,
      stagger: 54,
      duration: 560,
    })
    groups.push(roleGroup)
  }

  // Supporting feature components.
  const supportSection = asElement(page.querySelector("#supporting-features"))
  if (supportSection) addSectionHeading(groups, supportSection)

  const supportGrid = asElement(supportSection?.querySelector(".platform-support-grid"))
  const supportGroup = createGroup(supportGrid)
  if (supportGroup && supportGrid) {
    addItems(supportGroup, queryAll(supportGrid, ".platform-support-card"), {
      variant: (index) => (index % 3 === 0 ? "left" : index % 3 === 2 ? "right" : "up"),
      startDelay: 0,
      stagger: 72,
      duration: 680,
    })
    groups.push(supportGroup)
  }

  // Security heading and every verification control.
  const security = asElement(page.querySelector(".platform-security-section"))
  if (security) addSectionHeading(groups, security)

  const securityGrid = asElement(security?.querySelector(".platform-security-grid"))
  const securityGroup = createGroup(securityGrid)
  if (securityGroup && securityGrid) {
    addItems(securityGroup, queryAll(securityGrid, ".platform-security-item"), {
      variant: (index) => (index % 2 === 0 ? "left" : "right"),
      startDelay: 0,
      stagger: 66,
      duration: 620,
    })
    groups.push(securityGroup)
  }

  // FAQ heading and each accordion item.
  const faq = asElement(page.querySelector(".platform-faq-section"))
  if (faq) addSectionHeading(groups, faq)

  const faqList = asElement(faq?.querySelector(".platform-faq-list"))
  const faqGroup = createGroup(faqList)
  if (faqGroup && faqList) {
    addItems(faqGroup, queryAll(faqList, ".platform-faq-item"), {
      startDelay: 0,
      stagger: 68,
      duration: 620,
    })
    groups.push(faqGroup)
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

  // Footer components enter once the end of the page reaches the viewport.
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
    element.style.setProperty("--platform-motion-delay", `${delay}ms`)
    element.style.setProperty("--platform-motion-duration", `${duration}ms`)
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
      element.style.removeProperty("--platform-motion-delay")
      element.style.removeProperty("--platform-motion-duration")
    })
  }, longestAnimation + 100)
}

function cleanupGroups(groups: MotionGroup[]) {
  groups.forEach((group) => {
    if (group.cleanupTimer) window.clearTimeout(group.cleanupTimer)
    group.items.forEach(({ element }) => {
      element.classList.remove(...MOTION_CLASSES)
      element.style.removeProperty("--platform-motion-delay")
      element.style.removeProperty("--platform-motion-duration")
    })
  })
}

export function PlatformEntranceMotion() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const page = document.querySelector<HTMLElement>(".platform-page")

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
      page.classList.add("platform-motion-enabled")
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
      page.classList.remove("platform-motion-enabled")
    }
  }, [])

  return null
}