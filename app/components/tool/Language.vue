<script lang="ts" setup>
const { locale, locales, t } = useI18n({ useScope: 'global' })
const { changeLocale } = useLanguage()
</script>

<template>
  <section class="space-y-4">
    <div class="prose dark:prose-invert">
      <p>{{ t('tool.language.response.control') }}</p>
      <ul>
        <li>{{ t('tool.language.response.choose') }}</li>
        <i18n-t keypath="tool.language.response.kbd" tag="li" scope="global">
          <template #kbd>
            <UKbd>L</UKbd>
          </template>
        </i18n-t>
      </ul>
    </div>
    <ClientOnly>
      <UCard variant="outline" class="md:max-w-1/2 m-1 shadow-sm bg-white dark:bg-neutral-900" :ui="{ body: 'flex justify-between items-center gap-2' }">
        <p class="block">
          {{ t('tool.language.change') }}
        </p>
        <USelect
          :model-value="locale"
          :items="locales.map(item => ({ label: item.name, value: item.code, icon: item.icon as string }))"
          :aria-label="t('tool.language.change')"
          class="min-w-36"
          @update:model-value="changeLocale"
        />
      </UCard>
    </ClientOnly>
  </section>
</template>
