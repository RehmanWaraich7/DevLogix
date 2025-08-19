// GROQ queries for fetching blog data
export const postsQuery = `*[_type == "post"] | order(publishedAt desc) {
  _id,
  title,
  "slug": slug.current,
  publishedAt,
  excerpt,
  mainImage {
    asset -> {
      _id,
      url
    },
    alt
  },
  body,
  categories[]-> {
    _id,
    title
  },
  "author": author -> {
    name,
    "slug": slug.current,
    image {
      asset -> {
        _id,
        url
      }
    }
  },
  "estimatedReadingTime": round(length(pt::text(body)) / 5 / 180 )
}`;

export const categoriesQuery = `*[_type == "category"] {
  _id,
  title,
  "slug": slug.current
}`;

// Updated query to use document ID instead of slug
export const postByIdQuery = `*[_type == "post" && _id == $id][0] {
  _id,
  title,
  "slug": slug.current,
  publishedAt,
  excerpt,
  mainImage {
    asset -> {
      _id,
      url
    },
    alt
  },
  body,
  categories[]-> {
    _id,
    title,
    "slug": slug.current
  },
  "author": author -> {
    name,
    "slug": slug.current,
    bio,
    image {
      asset -> {
        _id,
        url
      }
    }
  },
  "estimatedReadingTime": round(length(pt::text(body)) / 5 / 180 )
}`;

// Alternative: Use title-based query if you prefer
export const postByTitleQuery = `*[_type == "post" && title == $title][0] {
  _id,
  title,
  "slug": slug.current,
  publishedAt,
  excerpt,
  mainImage {
    asset -> {
      _id,
      url
    },
    alt
  },
  body,
  categories[]-> {
    _id,
    title,
    "slug": slug.current
  },
  "author": author -> {
    name,
    "slug": slug.current,
    bio,
    image {
      asset -> {
        _id,
        url
      }
    }
  },
  "estimatedReadingTime": round(length(pt::text(body)) / 5 / 180 )
}`;
