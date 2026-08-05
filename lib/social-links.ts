export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/pkmk_inexport/",
  tiktok: "https://www.tiktok.com/@inexport.id_pkmkusakti",
  linkedin: "https://www.linkedin.com/company/inexport/",
} as const

export const SOCIAL_PROFILES = [
  { name: "Instagram", href: SOCIAL_LINKS.instagram },
  { name: "TikTok", href: SOCIAL_LINKS.tiktok },
  { name: "LinkedIn", href: SOCIAL_LINKS.linkedin },
] as const

export const SOCIAL_SAME_AS = SOCIAL_PROFILES.map((profile) => profile.href)
