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

const ITEM_CLASS = "academy-motion-item"
const VISIBLE_CLASS = "academy-motion-item--visible"
const VARIANT_PREFIX = "academy-motion-item--"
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
  const heading = asElement(section.querySelector(".academy-section-heading"))
  const group = createGroup(heading)
  if (!group || !heading) return

  addItem(group, asElement(heading.querySelector(".academy-kicker")), "left", 0, 580)
  addItem(group, asElement(heading.querySelector("h2")), "up", 75, 740)
  addItem(group, asElement(heading.querySelector(":scope > p")), "up", 150, 660)
  groups.push(group)
}

function discoverGroups(page: HTMLElement): MotionGroup[] {
  const groups: MotionGroup[] = []

  // Hero: copy, actions, signals, and image details enter independently.
  const hero = asElement(page.querySelector(".academy-hero"))
  const heroInner = asElement(hero?.querySelector(".academy-hero__inner"))
  const heroGroup = createGroup(heroInner)
  if (heroGroup && heroInner) {
    addItem(heroGroup, asElement(heroInner.querySelector(".academy-hero__copy .academy-kicker")), "left", 0, 580)
    addItem(heroGroup, asElement(heroInner.querySelector(".academy-hero__copy h1")), "up", 75, 790)
    addItem(heroGroup, asElement(heroInner.querySelector(".academy-hero__description")), "up", 165, 680)
    addItems(heroGroup, queryAll(heroInner, ".academy-hero__actions > *"), {
      startDelay: 245,
      stagger: 75,
      duration: 600,
    })
    addItems(heroGroup, queryAll(heroInner, ".academy-hero__signal"), {
      startDelay: 355,
      stagger: 68,
      duration: 580,
    })
    addItem(heroGroup, asElement(heroInner.querySelector(".academy-hero__visual")), "scale", 115, 860)
    addItem(heroGroup, asElement(heroInner.querySelector(".academy-hero__image-badge")), "right", 430, 580)
    addItem(heroGroup, asElement(heroInner.querySelector(".academy-hero__image-caption")), "up", 500, 640)
    addItem(heroGroup, asElement(heroInner.querySelector(".academy-hero__side-label")), "right", 565, 560)
    groups.push(heroGroup)
  }

  // Learning system heading.
  const system = asElement(page.querySelector(".academy-system"))
  if (system) addSectionHeading(groups, system)

  // Learning matrix: intro contents and every format row.
  const matrix = asElement(system?.querySelector(".academy-format-matrix"))
  const matrixGroup = createGroup(matrix)
  if (matrixGroup && matrix) {
    const intro = asElement(matrix.querySelector(".academy-format-matrix__intro"))
    addItem(matrixGroup, intro, "left", 0, 760)
    if (intro) {
      addItems(matrixGroup, directChildren(intro), {
        variant: "up",
        startDelay: 110,
        stagger: 55,
        duration: 560,
      })
    }
    addItems(matrixGroup, queryAll(matrix, ".academy-format-row"), {
      variant: (index) => (index % 2 === 0 ? "right" : "up"),
      startDelay: 190,
      stagger: 72,
      duration: 650,
    })
    groups.push(matrixGroup)
  }

  // Topics heading.
  const topics = asElement(page.querySelector(".academy-topics"))
  if (topics) addSectionHeading(groups, topics)

  // Featured topic and each editorial topic row.
  const topicLayout = asElement(topics?.querySelector(".academy-topic-layout"))
  const topicsGroup = createGroup(topicLayout)
  if (topicsGroup && topicLayout) {
    const feature = asElement(topicLayout.querySelector(".academy-topic-feature"))
    addItem(topicsGroup, feature, "scale", 0, 800)
    if (feature) {
      addItems(
        topicsGroup,
        [
          asElement(feature.querySelector(".academy-topic-feature__icon")),
          asElement(feature.querySelector(":scope > span")),
          asElement(feature.querySelector("h3")),
          asElement(feature.querySelector(":scope > p")),
          asElement(feature.querySelector(".academy-topic-feature__rule")),
        ].filter((element): element is HTMLElement => element !== null),
        {
          variant: "up",
          startDelay: 130,
          stagger: 58,
          duration: 560,
        },
      )
    }
    addItems(topicsGroup, queryAll(topicLayout, ".academy-topic-row"), {
      variant: "right",
      startDelay: 170,
      stagger: 85,
      duration: 650,
    })
    groups.push(topicsGroup)
  }

  // Mentor copy, statement, connected list, and every preparation step.
  const mentor = asElement(page.querySelector(".academy-mentor"))
  const mentorInner = asElement(mentor?.querySelector(".academy-mentor__inner"))
  const mentorGroup = createGroup(mentorInner)
  if (mentorGroup && mentorInner) {
    addItem(mentorGroup, asElement(mentorInner.querySelector(".academy-mentor__copy .academy-kicker")), "left", 0, 580)
    addItem(mentorGroup, asElement(mentorInner.querySelector(".academy-mentor__copy h2")), "up", 75, 740)
    addItem(mentorGroup, asElement(mentorInner.querySelector(".academy-mentor__copy > p")), "up", 150, 650)
    addItem(mentorGroup, asElement(mentorInner.querySelector(".academy-mentor__statement")), "left", 230, 620)
    addItem(mentorGroup, asElement(mentorInner.querySelector(".academy-mentor__steps")), "scale", 105, 760)
    addItems(mentorGroup, queryAll(mentorInner, ".academy-mentor__steps > li"), {
      variant: "right",
      startDelay: 245,
      stagger: 82,
      duration: 620,
    })
    groups.push(mentorGroup)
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
    element.style.setProperty("--academy-motion-delay", `${delay}ms`)
    element.style.setProperty("--academy-motion-duration", `${duration}ms`)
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
      element.style.removeProperty("--academy-motion-delay")
      element.style.removeProperty("--academy-motion-duration")
    })
  }, longestAnimation + 100)
}

function cleanupGroups(groups: MotionGroup[]) {
  groups.forEach((group) => {
    if (group.cleanupTimer) window.clearTimeout(group.cleanupTimer)
    group.items.forEach(({ element }) => {
      element.classList.remove(...MOTION_CLASSES)
      element.style.removeProperty("--academy-motion-delay")
      element.style.removeProperty("--academy-motion-duration")
    })
  })
}

export function AcademyEntranceMotion() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const page = document.querySelector<HTMLElement>(".academy-page")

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
      page.classList.add("academy-motion-enabled")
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
      page.classList.remove("academy-motion-enabled")
    }
  }, [])

  return null
}