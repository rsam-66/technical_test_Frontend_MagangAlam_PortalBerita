import { ref, computed, useFetch } from '#imports'

// interface untuk data artikel dari API
interface Article {
  url: string
  title: string
  author: string
  source: { id: string; name: string }
  content: string
  urlToImage: string
  description: string
  publishedAt: string
}

export const useArticles = () => {
  const searchQuery = ref('')
  const authorFilter = ref('')
  const sortOrder = ref('newest')

  // fetch data dari API
  const { data, pending, error } = useFetch(
    'https://api.npoint.io/749e4cc46af7d03db38a'
  )

  // ambil array articles dari response
  const allArticles = computed(() => {
    return (data.value as any)?.articles ?? []
  })

  // ambil list author unik untuk filter dropdown
  const authors = computed(() => {
    const names = allArticles.value
      .map((a: Article) => a.author)
      .filter((a: string) => a && a.trim().length > 0)
    return [...new Set(names)].sort()
  })

  // filter dan sort articles
  const filteredArticles = computed(() => {
    let result = [...allArticles.value]

    // cari berdasarkan judul atau deskripsi
    if (searchQuery.value.trim()) {
      const q = searchQuery.value.toLowerCase()
      result = result.filter((a: Article) =>
        a.title?.toLowerCase().includes(q) ||
        a.description?.toLowerCase().includes(q)
      )
    }

    // filter berdasarkan author
    if (authorFilter.value) {
      result = result.filter((a: Article) => a.author === authorFilter.value)
    }

    // urutkan berdasarkan tanggal
    result.sort((a: Article, b: Article) => {
      const dateA = new Date(a.publishedAt).getTime()
      const dateB = new Date(b.publishedAt).getTime()
      return sortOrder.value === 'newest' ? dateB - dateA : dateA - dateB
    })

    return result
  })

  return {
    articles: filteredArticles,
    allArticles,
    authors,
    searchQuery,
    authorFilter,
    sortOrder,
    pending,
    error,
  }
}
