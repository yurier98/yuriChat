<script setup lang="ts">
import type { LocationResponse } from '~~/types'

const { t } = useI18n({ useScope: 'global' })

const location = ref<LocationResponse | null>(null)
const pending = ref(true)

// Fallback data in case API fails
const fallbackLocation: LocationResponse = {
  name: 'Curitiba',
  coordinates: { latitude: -25.4284, longitude: -49.2733 },
  city: 'Curitiba',
  countryCode: 'BR',
  flag: '🇧🇷',
}

const locationData = computed(() => location.value ?? fallbackLocation)
const { locale } = useI18n({ useScope: 'global' })
const countryName = computed(() => new Intl.DisplayNames([locale.value], { type: 'region' }).of(locationData.value.countryCode))

try {
  location.value = await $fetch<LocationResponse>('/api/location')
}
catch {
  location.value = null
}
finally {
  pending.value = false
}
</script>

<template>
  <section>
    <div class="prose dark:prose-invert mb-4">
      <i18n-t keypath="tool.location" tag="p" scope="global">
        <template #location>
          <strong>{{ locationData.city }}, {{ countryName }} {{ locationData.flag }}</strong>
        </template>
      </i18n-t>
    </div>

    <!-- Map -->
    <div v-if="!pending" class="mt-4">
      <div class="prose dark:prose-invert mb-3">
        <h4 class="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
          <UIcon name="i-ph-map-duotone" class="text-primary" />
          {{ t('tool.map.title') }}
        </h4>
      </div>
      <ToolMapViewer :location="locationData" />
    </div>

    <!-- Loading State -->
    <div v-if="pending" class="m-1 shadow-sm rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-800 dark:to-gray-900">
      <div class="p-6">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-12 h-12 bg-gray-300 dark:bg-gray-600 rounded-full animate-pulse" />
          <div class="flex-1">
            <div class="h-4 bg-gray-300 dark:bg-gray-600 rounded animate-pulse mb-2" />
            <div class="h-3 bg-gray-300 dark:bg-gray-600 rounded animate-pulse w-3/4" />
          </div>
        </div>
        <div class="space-y-3">
          <div class="h-3 bg-gray-300 dark:bg-gray-600 rounded animate-pulse" />
          <div class="h-3 bg-gray-300 dark:bg-gray-600 rounded animate-pulse w-2/3" />
          <div class="h-3 bg-gray-300 dark:bg-gray-600 rounded animate-pulse w-1/2" />
        </div>
      </div>
    </div>
  </section>
</template>
