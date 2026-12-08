<template>
  <div>
    <!-- ─── HERO ───────────────────────────────────────────── -->
    <section class="relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-b from-base-100 via-base-100 to-base-200" />
      <div
        class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[640px] bg-primary/[0.05] rounded-full blur-3xl pointer-events-none"
      />

      <div class="section-container relative z-10 py-24 md:py-32 text-center">
        <p class="eyebrow mb-5">Der BBB-Newsletter</p>
        <h1 class="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-base-content leading-[1.05]">
          3 Perspektiven.<br />
          <span class="text-primary">1 Mail pro Woche.</span>
        </h1>
        <p class="text-base-content/60 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mt-7 mb-10">
          Bitcoin, Business und Krypto-Praxis – das Beste aus den Kanälen von Alex, Robert und Marco,
          kompakt eingeordnet und ohne Hype. Kostenlos.
        </p>

        <NewsletterSignup variant="hero" placement="newsletter-hero" />

        <div class="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mt-10 text-xs text-base-content/45">
          <span class="flex items-center gap-1.5"><Icon name="lucide:calendar" class="w-3.5 h-3.5 text-primary/70" /> Einmal pro Woche</span>
          <span class="flex items-center gap-1.5"><Icon name="lucide:ban" class="w-3.5 h-3.5 text-primary/70" /> Kein Spam</span>
          <span class="flex items-center gap-1.5"><Icon name="lucide:log-out" class="w-3.5 h-3.5 text-primary/70" /> Jederzeit abmeldbar</span>
        </div>
      </div>
    </section>

    <!-- ─── DREI PERSPEKTIVEN ──────────────────────────────── -->
    <section class="section-py bg-base-200">
      <div class="section-container">
        <div class="max-w-2xl mb-14">
          <p class="eyebrow mb-3">Wer dir schreibt</p>
          <h2 class="text-3xl md:text-4xl font-extrabold tracking-tight text-base-content mb-4">
            Drei Köpfe, drei Schwerpunkte
          </h2>
          <p class="text-base-content/55 text-base leading-relaxed">
            Jeder von uns schaut anders auf den Krypto-Sektor. Im Newsletter bekommst du alle drei Blickwinkel in einer Mail.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div
            v-for="p in perspectives"
            :key="p.host.id"
            class="bg-base-100 rounded-2xl border border-base-300/60 p-7"
          >
            <div class="flex items-center gap-4 mb-5">
              <div class="w-14 h-14 rounded-full overflow-hidden shrink-0 bg-base-300">
                <NuxtImg
                  :src="p.host.image"
                  :alt="p.host.name"
                  class="w-full h-full object-cover"
                  width="112"
                  height="112"
                  format="webp"
                />
              </div>
              <div>
                <p class="font-bold text-base-content">{{ p.host.name }}</p>
                <p class="text-xs font-semibold text-primary mt-0.5">{{ p.focus }}</p>
              </div>
            </div>
            <p class="text-sm text-base-content/55 leading-relaxed">{{ p.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ─── WAS DICH ERWARTET ──────────────────────────────── -->
    <!-- TODO: Rubriken an Alex' inhaltliches Konzept anpassen -->
    <section class="section-py bg-base-100">
      <div class="section-container">
        <div class="max-w-2xl mb-14">
          <p class="eyebrow mb-3">Inhalt</p>
          <h2 class="text-3xl md:text-4xl font-extrabold tracking-tight text-base-content">
            Was dich jede Woche erwartet
          </h2>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div
            v-for="item in contents"
            :key="item.title"
            class="bg-base-200 rounded-2xl border border-base-300/60 p-6"
          >
            <div class="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
              <Icon :name="item.icon" class="w-5 h-5 text-primary" />
            </div>
            <h3 class="font-bold text-sm text-base-content mb-2">{{ item.title }}</h3>
            <p class="text-xs text-base-content/55 leading-relaxed">{{ item.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ─── SO FUNKTIONIERT'S ──────────────────────────────── -->
    <section class="section-py bg-base-200">
      <div class="section-container">
        <div class="text-center max-w-2xl mx-auto mb-14">
          <p class="eyebrow mb-3">In 30 Sekunden dabei</p>
          <h2 class="text-3xl md:text-4xl font-extrabold tracking-tight text-base-content">So funktioniert’s</h2>
        </div>
        <ol class="grid grid-cols-1 md:grid-cols-3 gap-5">
          <li
            v-for="(step, i) in steps"
            :key="step.title"
            class="bg-base-100 rounded-2xl border border-base-300/60 p-7"
          >
            <div class="text-4xl font-extrabold text-primary tabular-nums mb-4">0{{ i + 1 }}</div>
            <h3 class="font-bold text-base text-base-content mb-2">{{ step.title }}</h3>
            <p class="text-sm text-base-content/55 leading-relaxed">{{ step.text }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- ─── FAQ ────────────────────────────────────────────── -->
    <section class="section-py bg-base-100">
      <div class="section-container">
        <div class="max-w-3xl mx-auto">
          <div class="text-center mb-12">
            <p class="eyebrow mb-3">Fragen</p>
            <h2 class="text-3xl md:text-4xl font-extrabold tracking-tight text-base-content">Gut zu wissen</h2>
          </div>
          <div class="space-y-3">
            <details
              v-for="faq in faqs"
              :key="faq.q"
              class="group bg-base-200 rounded-2xl border border-base-300/60 px-6 py-5"
            >
              <summary class="flex items-center justify-between gap-4 cursor-pointer list-none font-semibold text-base-content">
                {{ faq.q }}
                <Icon name="lucide:chevron-down" class="w-4 h-4 text-primary shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <p class="text-sm text-base-content/60 leading-relaxed mt-3">{{ faq.a }}</p>
            </details>
          </div>
        </div>
      </div>
    </section>

    <!-- ─── ABSCHLUSS-CTA ──────────────────────────────────── -->
    <section class="pb-20 md:pb-28 bg-base-100">
      <div class="section-container">
        <NewsletterSignup
          variant="card"
          placement="newsletter-ende"
          eyebrow="Jetzt eintragen"
          title="Bereit für deine erste Ausgabe?"
          text="Eine Mail pro Woche, drei Perspektiven, null Hype. Kostenlos und jederzeit abmeldbar."
        />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { hosts } from '~/data/hosts'

const title = 'Newsletter – Big Bitcoin Business'
const description =
  'Der kostenlose BBB-Newsletter: einmal pro Woche das Beste aus den Kanälen von Alexander Mayer, Robert Steinadler und Marco Schneekluth – Bitcoin, Business und Krypto-Praxis ohne Hype.'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
})

const hostById = (id: string) => hosts.find((h) => h.id === id)!

const perspectives = [
  {
    host: hostById('alexander-mayer'),
    focus: 'Märkte & Investment',
    text: 'Investor und Unternehmer seit 2017. Schaut auf die Marktmechanismen hinter den großen Bewegungen.',
  },
  {
    host: hostById('robert-steinadler'),
    focus: 'Journalistische Einordnung',
    text: 'Seit 2013 im Krypto-Markt, Herausgeber des Bitcoin-Kurier. Ordnet Entwicklungen verständlich ein.',
  },
  {
    host: hostById('marco-schneekluth'),
    focus: 'Technik & Verwahrung',
    text: 'Seit 2014 im Bitcoin-Bereich, Gründer von kryptokenner.de. Erklärt Technik und sichere Selbstverwahrung.',
  },
]

const contents = [
  {
    icon: 'lucide:layers',
    title: 'Das Beste aus drei Kanälen',
    text: 'Neue Videos, Podcast-Folgen und Artikel von Alex, Robert und Marco – an einem Ort.',
  },
  {
    icon: 'lucide:compass',
    title: 'Einordnung statt Hype',
    text: 'Was wirklich wichtig war – und was du getrost ignorieren kannst.',
  },
  {
    icon: 'lucide:shield-check',
    title: 'Praxis & Sicherheit',
    text: 'Konkrete Tipps zu Verwahrung, Tools und typischen Fehlern.',
  },
  {
    icon: 'lucide:sparkles',
    title: 'Als Erstes informiert',
    text: 'Neue Kurse und Projekte der BBB-Crew erfährst du hier zuerst.',
  },
]

const steps = [
  { title: 'Eintragen', text: 'E-Mail-Adresse eingeben und auf „Kostenlos abonnieren“ klicken.' },
  { title: 'Bestätigen', text: 'Du bekommst eine Mail mit einem Bestätigungslink. Ein Klick, und du bist dabei.' },
  { title: 'Lesen', text: 'Ab sofort landet einmal pro Woche die neue Ausgabe in deinem Postfach.' },
]

const faqs = [
  { q: 'Kostet der Newsletter etwas?', a: 'Nein. Der Newsletter ist und bleibt kostenlos.' },
  { q: 'Wie oft bekomme ich eine Mail?', a: 'Einmal pro Woche. Keine Werbeflut, keine täglichen Mails.' },
  {
    q: 'Wie melde ich mich wieder ab?',
    a: 'Über den Abmeldelink am Ende jeder Ausgabe – ein Klick genügt.',
  },
  {
    q: 'Was passiert mit meiner E-Mail-Adresse?',
    a: 'Wir nutzen sie nur für den Versand des Newsletters und geben sie nicht weiter. Details findest du in unserer Datenschutzerklärung.',
  },
  {
    q: 'Ist das Anlageberatung?',
    a: 'Nein. Wir teilen unsere Einschätzungen und Erfahrungen. Investitionsentscheidungen triffst du selbst und auf eigenes Risiko.',
  },
]
</script>
