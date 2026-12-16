export const PROFILE_PAGE_QUERY = /* groq */ `{
  "profile": *[_type == "siteProfile"][0]{
    title,
    handle,
    bio,
    avatar,
    footerText,
    theme
  },
  "items": *[_type == "linkItem" && isActive != false] | order(order asc){
    _id,
    itemType,
    title,
    url,
    iconType,
    thumbnail,
    order
  }
}`;
