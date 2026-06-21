import { motion } from 'framer-motion'
import Section from './Section'
import { experience } from '../data/portfolio'

export default function Experience() {
  return (
    <Section id="experience" kicker="03 / Experience" title="Where I've Worked">
      <div className="relative">
        {/* Vertical timeline line */}
        <div className="absolute left-0 top-0 hidden h-full w-px bg-gradient-to-b from-neon-cyan via-neon-violet to-transparent md:left-2 md:block" />

        <div className="space-y-10">
          {experience.map((job, i) => (
            <motion.div
              key={`${job.company}-${i}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="relative md:pl-12"
            >
              {/* Node */}
              <span className="absolute left-0 top-2 hidden h-4 w-4 -translate-x-1/2 rounded-full border-2 border-neon-cyan bg-base-900 md:left-2 md:block" />

              <div className="glass glass-hover rounded-2xl p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-semibold text-white">
                    {job.role}
                    <span className="text-neon-cyan"> @ {job.company}</span>
                  </h3>
                  <span className="font-mono text-sm text-slate-400">
                    {job.period}
                  </span>
                </div>
                {job.location && (
                  <p className="mt-1 text-sm text-slate-500">{job.location}</p>
                )}

                <ul className="mt-4 space-y-2 text-slate-300">
                  {job.bullets.map((b, j) => (
                    <li key={j} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neon-cyan" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                {job.tech?.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {job.tech.map((t) => (
                      <span key={t} className="chip text-xs">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  )
}
