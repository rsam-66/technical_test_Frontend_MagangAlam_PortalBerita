<script setup>
const {
  articles,
  authors,
  searchQuery,
  authorFilter,
  sortOrder,
  pending,
  error,
} = useArticles()

// ambil berita utama (artikel pertama) dan sisanya
const headlineArticle = computed(() => articles.value[0])
const sideArticles = computed(() => articles.value.slice(1, 4))
const restArticles = computed(() => articles.value.slice(4))
</script>

<template>
  <div class="min-h-screen bg-gray-100">
    <!-- Header -->
    <header class="bg-blue-800 text-white sticky top-0 z-10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <h1 class="text-2xl font-bold">
          📰 Portal Berita
        </h1>
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <!-- Controls -->
      <div class="flex flex-col sm:flex-row gap-3 mb-6">
        <!-- Search (full width di atas) -->
        <input
          v-model="searchQuery"
          type="text"
          placeholder="🔍 Cari artikel..."
          class="flex-1 px-4 py-2 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <!-- Author filter dan Sort button di samping -->
        <div class="flex gap-3">
          <select
            v-model="authorFilter"
            class="flex-1 px-4 py-2 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Author</option>
            <option v-for="author in authors" :key="author" :value="author">
              {{ author }}
            </option>
          </select>

          <button
            @click="sortOrder = sortOrder === 'newest' ? 'oldest' : 'newest'"
            class="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 whitespace-nowrap"
          >
            {{ sortOrder === 'newest' ? '⬇ Terbaru' : '⬆ Terlama' }}
          </button>
        </div>
      </div>

      <!-- Loading -->
      <div v-if="pending" class="text-center py-20 text-gray-500">
        Loading News  . . .
      </div>

      <!-- Error -->
      <div v-else-if="error" class="text-center py-20">
        <p class="text-red-500 font-medium">An error occurred while loading the news.</p>
        <p class="text-gray-400 text-sm mt-1">Try refreshing the page.</p>
      </div>

      <!-- Empty state -->
      <div v-else-if="articles.length === 0" class="text-center py-20">
        <p class="text-gray-400 text-lg">No articles found.</p>
      </div>

      <!-- Konten berita -->
      <div v-else>
        <!-- Berita Utama (Headline + Side news) -->
        <section class="mb-8">
          <h2 class="text-lg font-bold text-gray-800 mb-4 border-l-4 border-blue-600 pl-3">
            Headlines
          </h2>
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <!-- Headline besar (kolom 1-2) -->
            <a
              v-if="headlineArticle"
              :href="headlineArticle.url"
              target="_blank"
              class="headline-card lg:col-span-2 bg-white rounded-lg shadow overflow-hidden block"
            >
              <div class="h-64 sm:h-80 bg-gray-200 overflow-hidden">
                <img
                  :src="headlineArticle.urlToImage || '/placeholder-news.png'"
                  :alt="headlineArticle.title"
                  class="w-full h-full object-cover"
                />
              </div>
              <div class="p-5">
                <span class="inline-block bg-red-600 text-white text-xs font-bold px-2 py-1 rounded mb-2">
                  Latest News
                </span>
                <h3 class="font-bold text-xl mb-2">{{ headlineArticle.title }}</h3>
                <p v-if="headlineArticle.description" class="text-gray-500 text-sm mb-3">
                  {{ headlineArticle.description }}
                </p>
                <div class="text-xs text-gray-400">
                  {{ headlineArticle.source.name }} · {{ headlineArticle.author }}
                </div>
              </div>
            </a>

            <!-- Side news (kolom 3) -->
            <div class="flex flex-col gap-4">
              <a
                v-for="(article, i) in sideArticles"
                :key="i"
                :href="article.url"
                target="_blank"
                class="side-card bg-white rounded-lg shadow overflow-hidden flex gap-3 p-3"
              >
                <img
                  :src="article.urlToImage || '/placeholder-news.png'"
                  :alt="article.title"
                  class="w-24 h-20 object-cover rounded flex-shrink-0"
                />
                <div class="flex flex-col justify-center">
                  <span class="text-xs text-blue-600 font-medium">{{ article.source.name }}</span>
                  <h4 class="font-semibold text-sm line-clamp-2 mt-1">{{ article.title }}</h4>
                </div>
              </a>
            </div>
          </div>
        </section>

        <!-- Berita Lainnya -->
        <section v-if="restArticles.length > 0">
          <h2 class="text-lg font-bold text-gray-800 mb-4 border-l-4 border-blue-600 pl-3">
            Other News
          </h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <ArticleCard
              v-for="(article, index) in restArticles"
              :key="index"
              :article="article"
            />
          </div>
        </section>
      </div>

      <!-- Result count -->
      <p v-if="!pending && !error" class="text-center text-xs text-gray-400 mt-8">
        Showing {{ articles.length }} articles
      </p>
    </main>
  </div>
</template>