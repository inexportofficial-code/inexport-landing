"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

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

const ITEM_CLASS = "home-motion-item"
const VISIBLE_CLASS = "home-motion-item--visible"
const VARIANT_PREFIX = "home-motion-item--"
const MOTION_CLASSES = [
  ITEM_CLASS,
  VISIBLE_CLASS,
  `${VARIANT_PREFIX}up`,
  `${VARIANT_PREFIX}left`,
  `${VARIANT_PREFIX}right`,
  `${VARIANT_PREFIX}scale`,
  `${VARIANT_PREFIX}line`,
]

const DEFAULT_DURATION = 720
const DEFAULT_STAGGER = 85

function asElement(value: Element | null | undefined): HTMLElement | null {
  return value instanceof HTMLElement ? value : null
}

function queryAll(root: ParentNode, selector: string): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(selector))
}

function createGroup(root: HTMLElement | null | undefined): MotionGroup | null {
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

function addEditorialHeading(groups: MotionGroup[], section: HTMLElement) {
  const heading = asElement(section.querySelector("h2"))
  const headingGrid = asElement(heading?.closest(".grid"))
  const group = createGroup(headingGrid ?? heading?.parentElement)

  if (!group || !heading) return

  addItem(group, asElement(heading.previousElementSibling), "left", 0, 620)
  addItem(group, heading, "up", 70, 760)

  const description = headingGrid
    ? asElement(headingGrid.querySelector(":scope > div:last-child > p"))
    : null

  addItem(group, description, "up", 150, 680)
  groups.push(group)
}

function discoverGroups(page: HTMLElement): MotionGroup[] {
  const groups: MotionGroup[] = []

  // Hero: each visible component enters independently after the page loader exits.
  const hero = asElement(page.querySelector(".home-hero"))
  const heroGroup = createGroup(hero)
  if (heroGroup && hero) {
    addItem(heroGroup, asElement(hero.querySelector(".home-hero__eyebrow")), "left", 0, 600)
    addItem(heroGroup, asElement(hero.querySelector("h1")), "up", 70, 780)
    addItem(heroGroup, asElement(hero.querySelector(".home-hero__description")), "up", 155, 700)
    addItems(heroGroup, queryAll(hero, ".home-hero__actions > *"), {
      startDelay: 235,
      stagger: 75,
      duration: 620,
    })
    addItems(heroGroup, queryAll(hero, ".home-hero__journey-item"), {
      startDelay: 340,
      stagger: 70,
      duration: 620,
    })
    addItem(heroGroup, asElement(hero.querySelector(".home-hero__media")), "scale", 110, 880)
    addItem(heroGroup, asElement(hero.querySelector(".home-hero__image-label--top")), "right", 430, 600)
    addItem(heroGroup, asElement(hero.querySelector(".home-hero__image-caption")), "up", 500, 650)
    addItem(heroGroup, asElement(hero.querySelector(".home-hero__side-note")), "right", 560, 620)
    groups.push(heroGroup)
  }

  // Audience strip directly below the hero.
  const audienceStrip = asElement(hero?.nextElementSibling)
  const audienceGroup = createGroup(audienceStrip)
  if (audienceGroup && audienceStrip) {
    addItems(audienceGroup, queryAll(audienceStrip, "span"), {
      startDelay: 0,
      stagger: 70,
      duration: 580,
    })
    groups.push(audienceGroup)
  }

  // Three core solutions: heading first, then each solution independently.
  const firstSolution = asElement(page.querySelector('a[href="/platform#export-readiness"]'))
  const solutionsSection = asElement(firstSolution?.closest("section"))
  if (solutionsSection) {
    addEditorialHeading(groups, solutionsSection)

    const solutionCards = queryAll(solutionsSection, 'a[href^="/platform#"]')
    const solutionsGroup = createGroup(asElement(solutionCards[0]?.parentElement))
    if (solutionsGroup) {
      addItems(solutionsGroup, solutionCards, {
        variant: (index) => (index === 0 ? "left" : index === solutionCards.length - 1 ? "right" : "up"),
        startDelay: 0,
        stagger: 105,
        duration: 760,
      })
      groups.push(solutionsGroup)
    }
  }

  // Connected export journey.
  const howSection = asElement(page.querySelector("#how-it-works"))
  if (howSection) {
    addEditorialHeading(groups, howSection)

    const process = asElement(howSection.querySelector(".platform-process"))
    const processGroup = createGroup(process)
    if (processGroup && process) {
      addItem(processGroup, asElement(process.querySelector(".platform-process__line")), "line", 20, 900)
      addItems(processGroup, queryAll(process, ".platform-process__step"), {
        startDelay: 80,
        stagger: 100,
        duration: 680,
      })
      groups.push(processGroup)
    }
  }

  // Interactive workspace preview.
  const platformSection = asElement(page.querySelector(".home-platform-v3"))
  if (platformSection) {
    const platformHeading = asElement(platformSection.querySelector(".home-platform-v3__heading"))
    const headingGroup = createGroup(platformHeading)
    if (headingGroup && platformHeading) {
      addItem(headingGroup, asElement(platformHeading.querySelector(".home-platform-v3__eyebrow")), "left", 0, 600)
      addItem(headingGroup, asElement(platformHeading.querySelector("h2")), "up", 70, 760)
      addItem(headingGroup, asElement(platformHeading.querySelector(":scope > p")), "up", 150, 680)
      groups.push(headingGroup)
    }

    const preview = asElement(platformSection.querySelector(".platform-preview"))
    const previewGroup = createGroup(preview)
    if (previewGroup && preview) {
      addItems(previewGroup, queryAll(preview, ".platform-preview__tabs button"), {
        startDelay: 0,
        stagger: 55,
        duration: 560,
      })
      addItem(previewGroup, asElement(preview.querySelector(".platform-preview__summary")), "left", 190, 760)
      addItem(previewGroup, asElement(preview.querySelector(".platform-preview__workspace-wrap")), "right", 250, 800)
      groups.push(previewGroup)
    }
  }

  // Export-potential mosaic.
  const sectorsSection = asElement(page.querySelector(".home-sectors-v3"))
  if (sectorsSection) {
    const sectorsHeading = asElement(sectorsSection.querySelector(".home-sectors-v3__heading"))
    const headingGroup = createGroup(sectorsHeading)
    if (headingGroup && sectorsHeading) {
      addItem(headingGroup, asElement(sectorsHeading.querySelector(".home-showcase__eyebrow")), "left", 0, 600)
      addItem(headingGroup, asElement(sectorsHeading.querySelector("h2")), "up", 70, 760)
      addItem(headingGroup, asElement(sectorsHeading.querySelector(":scope > p")), "up", 150, 680)
      groups.push(headingGroup)
    }

    const mosaic = asElement(sectorsSection.querySelector(".home-sector-mosaic"))
    const mosaicGroup = createGroup(mosaic)
    if (mosaicGroup && mosaic) {
      addItems(mosaicGroup, queryAll(mosaic, ".home-sector-mosaic__card"), {
        variant: (index) => (index === 0 || index === 5 ? "scale" : index % 2 === 0 ? "right" : "left"),
        startDelay: 0,
        stagger: 85,
        duration: 760,
      })
      groups.push(mosaicGroup)
    }
  }

  // Trust section: visual, copy, then each verification control.
  const trustSection = asElement(page.querySelector(".home-trust-v2"))
  if (trustSection) {
    const trustHeading = asElement(trustSection.querySelector(".home-showcase__heading"))
    const headingGroup = createGroup(trustHeading)
    if (headingGroup && trustHeading) {
      addItem(headingGroup, asElement(trustHeading.querySelector(".home-showcase__eyebrow")), "left", 0, 600)
      addItem(headingGroup, asElement(trustHeading.querySelector("h2")), "up", 70, 760)
      addItem(headingGroup, asElement(trustHeading.querySelector(":scope > p")), "up", 150, 680)
      groups.push(headingGroup)
    }

    const trustPanel = asElement(trustSection.querySelector(".home-trust-v2__panel"))
    const panelGroup = createGroup(trustPanel)
    if (panelGroup && trustPanel) {
      addItem(panelGroup, asElement(trustPanel.querySelector(".home-trust-v2__media")), "left", 0, 820)
      addItem(panelGroup, asElement(trustPanel.querySelector(".home-trust-v2__icon")), "scale", 120, 600)
      addItem(panelGroup, asElement(trustPanel.querySelector(".home-trust-v2__kicker")), "up", 165, 600)
      addItem(panelGroup, asElement(trustPanel.querySelector(".home-trust-v2__content > h3")), "up", 215, 720)
      addItem(panelGroup, asElement(trustPanel.querySelector(".home-trust-v2__description")), "up", 270, 660)
      addItems(panelGroup, queryAll(trustPanel, ".home-trust-v2__feature"), {
        startDelay: 340,
        stagger: 55,
        duration: 560,
      })
      groups.push(panelGroup)
    }
  }

  // Partner ecosystem.
  const partnersSection = asElement(page.querySelector(".home-partners-v2"))
  if (partnersSection) {
    const partnersHeading = asElement(partnersSection.querySelector(".home-showcase__heading"))
    const headingGroup = createGroup(partnersHeading)
    if (headingGroup && partnersHeading) {
      addItem(headingGroup, asElement(partnersHeading.querySelector(".home-showcase__eyebrow")), "left", 0, 600)
      addItem(headingGroup, asElement(partnersHeading.querySelector("h2")), "up", 70, 760)
      addItem(headingGroup, asElement(partnersHeading.querySelector(":scope > p")), "up", 150, 680)
      groups.push(headingGroup)
    }

    const marquee = asElement(partnersSection.querySelector(".home-partners-v2__marquee"))
    const marqueeGroup = createGroup(marquee)
    if (marqueeGroup && marquee) {
      addItem(marqueeGroup, marquee, "scale", 0, 760)
      groups.push(marqueeGroup)
    }

    const partnerCta = asElement(partnersSection.querySelector(".home-partners-v2__cta"))
    const partnerCtaGroup = createGroup(partnerCta)
    if (partnerCtaGroup && partnerCta) {
      addItem(partnerCtaGroup, asElement(partnerCta.querySelector(":scope > div")), "left", 0, 700)
      addItem(partnerCtaGroup, asElement(partnerCta.querySelector(":scope > a, :scope > button")), "right", 90, 650)
      groups.push(partnerCtaGroup)
    }
  }

  // Insight cards.
  const insightsSection = asElement(page.querySelector(".home-insights-v2"))
  if (insightsSection) {
    const insightsHeading = asElement(insightsSection.querySelector(".home-showcase__heading"))
    const headingGroup = createGroup(insightsHeading)
    if (headingGroup && insightsHeading) {
      addItem(headingGroup, asElement(insightsHeading.querySelector(".home-showcase__eyebrow")), "left", 0, 600)
      addItem(headingGroup, asElement(insightsHeading.querySelector("h2")), "up", 70, 760)
      addItem(headingGroup, asElement(insightsHeading.querySelector(":scope > p")), "up", 150, 680)
      groups.push(headingGroup)
    }

    const insightGrid = asElement(insightsSection.querySelector(".home-insights-v2__grid"))
    const insightGroup = createGroup(insightGrid)
    if (insightGroup && insightGrid) {
      addItems(insightGroup, Array.from(insightGrid.children).filter((child): child is HTMLElement => child instanceof HTMLElement), {
        startDelay: 0,
        stagger: 100,
        duration: 740,
      })
      groups.push(insightGroup)
    }

    const insightFooter = asElement(insightsSection.querySelector(".home-insights-v2__footer"))
    const insightFooterGroup = createGroup(insightFooter)
    if (insightFooterGroup && insightFooter) {
      addItems(insightFooterGroup, Array.from(insightFooter.children).filter((child): child is HTMLElement => child instanceof HTMLElement), {
        variant: (index) => (index === 0 ? "left" : "right"),
        stagger: 80,
        duration: 650,
      })
      groups.push(insightFooterGroup)
    }
  }

  // Instagram feed: heading, profile link, and individual posts.
  const instagramSection = asElement(page.querySelector(".home-instagram"))
  if (instagramSection) {
    const heading = asElement(instagramSection.querySelector(".home-instagram__heading"))
    const headingGroup = createGroup(heading)
    if (headingGroup && heading) {
      addItem(headingGroup, asElement(heading.querySelector(".home-instagram__eyebrow")), "left", 0, 600)
      addItem(headingGroup, asElement(heading.querySelector("h2")), "up", 70, 760)
      addItem(headingGroup, asElement(heading.querySelector(".home-instagram__intro")), "right", 140, 680)
      groups.push(headingGroup)
    }

    const feed = asElement(instagramSection.querySelector(".home-instagram__grid, .home-instagram__fallback"))
    const feedGroup = createGroup(feed)
    if (feedGroup && feed) {
      const items = feed.matches(".home-instagram__fallback")
        ? [feed]
        : Array.from(feed.children).filter((child): child is HTMLElement => child instanceof HTMLElement)
      addItems(feedGroup, items, { startDelay: 0, stagger: 75, duration: 680 })
      groups.push(feedGroup)
    }
  }

  // Final CTA: copy, journey steps, and both actions.
  const finalCta = asElement(page.querySelector(".home-cta .site-cta"))
  const ctaGroup = createGroup(finalCta)
  if (ctaGroup && finalCta) {
    addItem(ctaGroup, asElement(finalCta.querySelector(".site-cta__eyebrow")), "left", 0, 600)
    addItem(ctaGroup, asElement(finalCta.querySelector(".site-cta__copy h2")), "up", 70, 760)
    addItem(ctaGroup, asElement(finalCta.querySelector(".site-cta__description")), "up", 145, 680)
    addItem(ctaGroup, asElement(finalCta.querySelector(".site-cta__journey > p")), "right", 120, 600)
    addItems(ctaGroup, queryAll(finalCta, ".site-cta__journey span"), {
      startDelay: 190,
      stagger: 60,
      duration: 560,
    })
    addItems(ctaGroup, queryAll(finalCta, ".site-cta__actions > *"), {
      variant: "right",
      startDelay: 330,
      stagger: 75,
      duration: 620,
    })
    groups.push(ctaGroup)
  }

  return groups.filter((group) => group.items.length > 0)
}

function prepareGroup(group: MotionGroup) {
  group.items.forEach(({ element, variant, delay, duration }) => {
    element.classList.add(ITEM_CLASS, `${VARIANT_PREFIX}${variant}`)
    element.style.setProperty("--home-motion-delay", `${delay}ms`)
    element.style.setProperty("--home-motion-duration", `${duration}ms`)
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
      element.style.removeProperty("--home-motion-delay")
      element.style.removeProperty("--home-motion-duration")
    })
  }, longestAnimation + 100)
}

function cleanupGroups(groups: MotionGroup[]) {
  groups.forEach((group) => {
    if (group.cleanupTimer) window.clearTimeout(group.cleanupTimer)
    group.items.forEach(({ element }) => {
      element.classList.remove(...MOTION_CLASSES)
      element.style.removeProperty("--home-motion-delay")
      element.style.removeProperty("--home-motion-duration")
    })
  })
}

export function HomeEntranceMotion() {
  const pathname = usePathname()

  useEffect(() => {
    if (pathname !== "/") return

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const page = document.querySelector<HTMLElement>(".home-page")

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
      page.classList.add("home-motion-enabled")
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
          threshold: 0.12,
          rootMargin: "0px 0px -7% 0px",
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

      // Fail-safe so content can never remain unanimated/hidden because of a loader issue.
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
      page.classList.remove("home-motion-enabled")
    }
  }, [pathname])

  return null
}