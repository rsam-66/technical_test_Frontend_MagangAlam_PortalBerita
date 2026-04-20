<script setup>
// definisi props yang diterima dari parent
defineProps({
  article: {
    type: Object,
    required: true,
  },
})

// fungsi untuk format tanggal ke bahasa Indonesia
function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
</script>

<template>
  <a
    :href="article.url"
    target="_blank"
    class="article-card block bg-white rounded-lg shadow overflow-hidden"
  >
    <!-- Gambar artikel -->
    <div class="h-48 bg-gray-200 overflow-hidden">
      <img
        :src="article.urlToImage || '/placeholder-news.png'"
        :alt="article.title"
        class="w-full h-full object-cover"
      />
    </div>

    <!-- Konten -->
    <div class="p-5 space-y-2">
      <!-- Sumber berita -->
      <span class="text-xs text-blue-600 font-medium">
        {{ article.source.name }}
      </span>

      <!-- Judul -->
      <h2 class="font-bold text-base mt-1 mb-2 line-clamp-2">
        {{ article.title }}
      </h2>

      <!-- Deskripsi -->
      <p
        v-if="article.description"
        class="text-gray-500 text-sm mb-3 line-clamp-2"
      >
        {{ article.description }}
      </p>

      <!-- Author dan tanggal -->
      <div class="flex items-center justify-between text-xs text-gray-400">
        <span v-if="article.author">{{ article.author }}</span>
        <span>{{ formatDate(article.publishedAt) }}</span>
      </div>
    </div>
  </a>
</template>
