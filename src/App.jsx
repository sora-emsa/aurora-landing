import { motion } from 'framer-motion'
import { Sparkles, Zap, Shield, ArrowRight, Star } from 'lucide-react'

const features = [
  { icon: Zap, title: 'Cepat', desc: 'Vite + React 19, dev server instan dan build ringan.' },
  { icon: Shield, title: 'Aman', desc: 'Aksesibel by default, tanpa dependensi berlebih.' },
  { icon: Sparkles, title: 'Cantik', desc: 'Tailwind v4 + Framer Motion untuk animasi mulus.' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.5, ease: 'easeOut' },
  }),
}

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 overflow-hidden">
      {/* Aurora glow background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-indigo-500/30 blur-[120px]" />
        <div className="absolute top-1/3 -right-40 h-[30rem] w-[30rem] rounded-full bg-fuchsia-500/20 blur-[120px]" />
        <div className="absolute bottom-0 -left-40 h-[30rem] w-[30rem] rounded-full bg-cyan-500/20 blur-[120px]" />
      </div>

      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2 font-semibold">
          <Sparkles className="h-5 w-5 text-indigo-400" />
          Aurora
        </div>
        <a
          href="https://github.com/sora-emsa/aurora-landing"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300 transition hover:border-white/30 hover:text-white"
        >
          <Star className="h-4 w-4" /> Star
        </a>
      </header>

      <main className="mx-auto max-w-6xl px-6">
        <section className="flex flex-col items-center py-24 text-center">
          <motion.span
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-slate-300"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400" /> Vite · React · Tailwind · Framer Motion
          </motion.span>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="max-w-3xl bg-gradient-to-br from-white to-slate-400 bg-clip-text text-5xl font-bold leading-tight text-transparent sm:text-6xl"
          >
            Landing page cantik dalam hitungan detik
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-6 max-w-xl text-lg text-slate-400"
          >
            Template minimal dengan animasi mulus dan efek aurora. Titik awal buat vibe coding proyek web berikutnya.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href="#features"
              className="group inline-flex items-center gap-2 rounded-full bg-indigo-500 px-6 py-3 font-medium text-white transition hover:bg-indigo-400"
            >
              Mulai <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <a
              href="https://vite.dev"
              className="rounded-full border border-white/10 px-6 py-3 font-medium text-slate-300 transition hover:border-white/30 hover:text-white"
            >
              Dokumentasi
            </a>
          </motion.div>
        </section>

        <section id="features" className="grid gap-6 pb-32 sm:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-80px' }}
              custom={i}
              whileHover={{ y: -6 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur"
            >
              <f.icon className="h-8 w-8 text-indigo-400" />
              <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{f.desc}</p>
            </motion.div>
          ))}
        </section>
      </main>

      <footer className="border-t border-white/10 py-8 text-center text-sm text-slate-500">
        Dibuat dengan Aurora · {new Date().getFullYear()}
      </footer>
    </div>
  )
}
