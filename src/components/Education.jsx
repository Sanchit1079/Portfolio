import { motion } from 'framer-motion'
import Section from './Section'
import { education, certifications } from '../data/portfolio'

export default function Education() {
  return (
    <Section id="education" kicker="05 / Education" title="Education & Credentials">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-6">
          {education.map((e, i) => (
            <motion.div
              key={`${e.school}-${i}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass glass-hover rounded-2xl p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold text-white">{e.degree}</h3>
                <span className="font-mono text-sm text-slate-400">
                  {e.period}
                </span>
              </div>
              <p className="mt-1 text-neon-cyan">{e.school}</p>
              {e.detail && (
                <p className="mt-2 text-sm text-slate-400">{e.detail}</p>
              )}
            </motion.div>
          ))}
        </div>

        {certifications.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass rounded-2xl p-6"
          >
            <h3 className="mb-4 font-mono text-sm uppercase tracking-wider text-neon-cyan">
              Certifications & Awards
            </h3>
            <ul className="space-y-3">
              {certifications.map((c, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neon-violet" />
                  <span className="text-slate-300">
                    <span className="text-white">{c.name}</span>
                    {c.issuer && (
                      <span className="text-slate-400"> — {c.issuer}</span>
                    )}
                    {c.year && (
                      <span className="font-mono text-slate-500"> ({c.year})</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </div>
    </Section>
  )
}
