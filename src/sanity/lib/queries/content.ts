import { defineQuery } from "next-sanity";

export const settingsQuery = defineQuery(`
  *[_type == "settings"][0]{
    name,
    role,
    roleSuffix,
    location,
    intro,
    heroStack,
    availability,
    email,
    schedulingUrl,
    interests,
    interestsBlurb,
    "interestPhotos": interestPhotos[]{ name, "imageUrl": image.asset->url },
    siteUrl,
    description,
    "avatarUrl": avatar.asset->url,
    "ogImageUrl": ogImage.asset->url,
    "resumeUrl": resume.asset->url,
    socials[]{ label, href, icon },
    aboutStatement,
    aboutAccent,
    aboutStory,
    heroRoles,
    heroLead,
    shopIncluded,
    proof[]{ value, plus, unit, note }
  }
`);

export const projectsQuery = defineQuery(`
  *[_type == "project"] | order(order asc, year desc){
    "slug": slug.current,
    title,
    summary,
    year,
    tags,
    href,
    repo,
    featured,
    "coverUrl": cover.asset->url,
    "mobileUrl": mobileShot.asset->url,
    brandColor,
    role,
    client,
    services,
    metrics[]{ value, label },
    challenge,
    solution,
    result,
    "gallery": gallery[].asset->url
  }
`);

export const jobsQuery = defineQuery(`
  *[_type == "job"] | order(order asc){
    title,
    company,
    location,
    dates,
    description
  }
`);

export const stackGroupsQuery = defineQuery(`
  *[_type == "stackGroup"] | order(order asc){
    title,
    items
  }
`);

export const credentialsQuery = defineQuery(`
  *[_type == "credential"] | order(order asc){
    title,
    issuer,
    date,
    href
  }
`);

export const educationQuery = defineQuery(`
  *[_type == "education"] | order(order asc){
    title,
    institution,
    campus,
    dates
  }
`);

