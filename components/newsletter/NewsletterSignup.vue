<template>
  <div :class="wrapperClass">
    <!-- Hinweis, solange der Newsletter noch nicht gestartet ist -->
    <div v-if="!live" :class="['mb-4', variant === 'hero' ? 'text-center' : '']">
      <span class="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
        <Icon name="lucide:clock" class="w-3.5 h-3.5" />
        Coming Soon
      </span>
    </div>

    <!-- Kopf (nur Karten- und Kompakt-Variante) -->
    <div v-if="!hideHeader && variant !== 'hero' && status !== 'success'" :class="variant === 'card' ? 'mb-7' : 'mb-4'">
      <p v-if="variant === 'card'" class="eyebrow mb-3">{{ eyebrow }}</p>
      <h2
        :class="variant === 'card'
          ? 'text-2xl md:text-3xl font-extrabold tracking-tight text-base-content mb-3'
          : 'text-sm font-bold text-base-content mb-1.5'"
      >
        {{ title }}
      </h2>
      <p :class="variant === 'card' ? 'text-base-content/55 text-sm md:text-base leading-relaxed max-w-xl' : 'text-xs text-base-content/50 leading-relaxed'">
        {{ text }}
      </p>
    </div>

    <!-- Formular -->
    <form v-if="status !== 'success'" novalidate @submit.prevent="submit">
      <!-- Honeypot: für Menschen unsichtbar, Bots füllen es aus -->
      <div aria-hidden="true" class="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label>Nicht ausfüllen <input v-model="website" type="text" name="website" tabindex="-1" autocomplete="off" /></label>
      </div>

      <div :class="variant === 'compact' ? 'flex flex-col sm:flex-row gap-2' : 'flex flex-col sm:flex-row gap-3'">
        <label :for="inputId" class="sr-only">E-Mail-Adresse</label>
        <input
          :id="inputId"
          v-model="email"
          type="email"
          name="email"
          autocomplete="email"
          inputmode="email"
          :placeholder="live ? 'deine@email.de' : 'Bald verfügbar'"
          :disabled="!live"
          required
          :aria-invalid="status === 'error'"
          :aria-describedby="`${inputId}-status`"
          :class="inputClass"
        />
        <button type="submit" :disabled="!live || status === 'loading'" :class="buttonClass">
          <Icon v-if="status === 'loading'" name="lucide:loader-2" class="w-4 h-4 animate-spin" />
          {{ !live ? 'Coming Soon' : status === 'loading' ? 'Wird gesendet …' : buttonLabel }}
        </button>
      </div>

      <p
        :id="`${inputId}-status`"
        aria-live="polite"
        :class="['mt-2 text-xs', status === 'error' ? 'text-error' : 'sr-only']"
      >
        {{ status === 'error' ? message : '' }}
      </p>

      <p v-if="!live" :class="['text-base-content/50 leading-relaxed', variant === 'hero' ? 'text-xs md:text-sm mt-2' : 'text-[11px] mt-1']">
        Der Newsletter startet in Kürze. Dann kannst du dich hier kostenlos eintragen.
      </p>
      <p v-else :class="['text-base-content/40 leading-relaxed', variant === 'hero' ? 'text-xs md:text-sm mt-2' : 'text-[11px] mt-1']">
        Kostenlos, jederzeit abmeldbar, keine Anlageberatung. Mehr in der
        <NuxtLink to="/datenschutz" class="underline hover:text-primary">Datenschutzerklärung</NuxtLink>.
      </p>
    </form>

    <!-- Erfolg -->
    <div v-else role="status" :class="['flex items-start gap-4', variant === 'hero' ? 'justify-center text-left' : '']">
      <div class="w-11 h-11 shrink-0 bg-primary/10 rounded-full flex items-center justify-center">
        <Icon name="lucide:mail-check" class="w-5 h-5 text-primary" />
      </div>
      <div>
        <p class="font-bold text-base-content" :class="variant === 'compact' ? 'text-sm' : 'text-lg'">Fast geschafft!</p>
        <p class="text-base-content/60 leading-relaxed" :class="variant === 'compact' ? 'text-xs' : 'text-sm'">
          {{ message }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  /** hero = großes Formular ohne Rahmen, card = Kasten mit Überschrift, compact = schmal (Footer) */
  variant?: 'hero' | 'card' | 'compact'
  /** Wo das Formular steht, z. B. "footer" – landet als Label in Ghost */
  placement: string
  eyebrow?: string
  title?: string
  text?: string
  buttonLabel?: string
  /** Überschrift und Text ausblenden, wenn die Umgebung sie schon zeigt */
  hideHeader?: boolean
}>(), {
  variant: 'card',
  eyebrow: 'Der BBB-Newsletter',
  title: '3 Perspektiven. 1 Mail pro Woche.',
  text: 'Das Beste aus den Kanälen von Alex, Robert und Marco – kompakt eingeordnet, ohne Hype. Kostenlos.',
  buttonLabel: 'Kostenlos abonnieren',
})

const { getRef } = useNewsletterSource()
const inputId = useId()

// Schalter in nuxt.config.ts (runtimeConfig.public.newsletterLive)
const liveFlag = useRuntimeConfig().public.newsletterLive as unknown
const live = liveFlag === true || liveFlag === 'true'

const email = ref('')
const website = ref('')
const status = ref<'idle' | 'loading' | 'success' | 'error'>('idle')
const message = ref('')

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

async function submit() {
  if (!live) return
  if (!EMAIL_RE.test(email.value.trim())) {
    status.value = 'error'
    message.value = 'Bitte gib eine gültige E-Mail-Adresse ein.'
    return
  }
  status.value = 'loading'
  try {
    await $fetch('/api/newsletter', {
      method: 'POST',
      body: {
        email: email.value.trim(),
        website: website.value,
        ref: getRef(),
        placement: props.placement,
      },
    })
    status.value = 'success'
    message.value = `Wir haben dir eine Bestätigungsmail an ${email.value.trim()} geschickt. Klick auf den Link darin, dann bist du dabei.`
  } catch (err: any) {
    status.value = 'error'
    message.value = err?.data?.message ?? 'Die Anmeldung hat nicht geklappt. Bitte versuch es gleich noch einmal.'
  }
}

const wrapperClass = computed(() => ({
  hero: 'relative w-full max-w-xl mx-auto',
  card: 'relative overflow-hidden rounded-3xl bg-gradient-to-br from-base-200 to-base-300 border border-base-300/60 px-6 py-10 md:px-12 md:py-14',
  compact: 'relative',
}[props.variant]))

const inputClass = computed(() => [
  'w-full min-w-0 flex-1 rounded-xl bg-base-100 border border-base-content/15 text-base-content placeholder:text-base-content/35',
  'focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition disabled:opacity-60 disabled:cursor-not-allowed',
  props.variant === 'compact' ? 'px-3.5 py-2.5 text-sm' : 'px-5 py-3.5 text-base',
])

const buttonClass = computed(() => [
  'inline-flex items-center justify-center gap-2 shrink-0 rounded-xl bg-primary text-primary-content font-semibold',
  'transition-all disabled:opacity-60',
  live ? 'hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/20 disabled:cursor-wait' : 'cursor-not-allowed',
  props.variant === 'compact' ? 'px-4 py-2.5 text-sm' : 'px-7 py-3.5 text-sm',
])
</script>
