<script lang="ts" setup>
import { useDateFormat } from '#imports'

const route = useRoute()
const { t, locale } = useI18n({ useScope: 'global' })
const localePath = useLocalePath()
const slug = String(route.params.slug)
const { data: versions } = await useAsyncData(`projects/${slug}`, () =>
  queryCollection('projects').where('slug', '=', slug).all())
const project = computed(() => pickByLocale(versions.value ?? [], locale.value)[0])

if (!project.value) {
  throw createError({
    statusCode: 404,
    statusMessage: `Project "${route.params.slug}" not found`,
  })
}

useSeoMeta({
  title: () => `${project.value?.title} — Yurier Herrera`,
  description: () => project.value?.description,
  author: 'Yurier Herrera',
})
</script>

<template>
  <UContainer v-if="project" class="mt-16 mb-22">
    <NuxtLink
      :to="localePath('/projects')"
      class="mb-4 text-sm text-neutral-500 duration-300 flex items-center gap-1 hover:text-black dark:hover:text-white"
    >
      <UIcon name="ph:arrow-left-duotone" size="16" />
      <span>{{ t('projects.back') }}</span>
    </NuxtLink>
    <div>
      <div class="flex items-end justify-between gap-2 flex-wrap">
        <h1
          class="font-bold text-3xl text-black dark:text-white"
        >
          {{ project.title }}
        </h1>
        <div
          class="text-sm text-neutral-500 duration-300 flex items-center gap-2"
        >
          <UIcon name="ph:calendar-duotone" size="16" />
          <p>{{ useDateFormat(project.publishedAt, 'DD MMMM YYYY', { locales: locale }).value }} </p>
          <PostShare :title="project.title" />
        </div>
      </div>
      <p class="mt-2 text-base">
        {{ project.description }}
      </p>
    </div>
    <div
      v-if="project.cover"
      class="w-full rounded-md my-8"
    >
      <ProseImg
        :src="`/projects/${project.cover}`"
        label="Project cover"
        class="w-full rounded-md my-8"
      />
    </div>
    <USeparator
      class="my-4"
      icon="i-ph-pencil-line-duotone"
    />
    <ClientOnly>
      <ContentRenderer
        :key="project.id"
        :value="project"
        class="!max-w-none prose dark:prose-invert"
      />
    </ClientOnly>
    <PostShare :title="project.title" class="mt-8" />
    <PostFooter />
  </UContainer>
</template>

<style scoped>
.prose h2 a,
.prose h3 a,
.prose h4 a {
  text-decoration: none;
}

.prose img {
  margin: 0;
}

.katex-html {
  display: none;
}

html {
  scroll-behavior: smooth;
}
</style>
