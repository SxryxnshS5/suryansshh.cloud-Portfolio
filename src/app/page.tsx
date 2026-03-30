'use client'

import SocialMedia from '@/components/SocialMedia'
import { ThemeToggle } from '@/components/ThemeToggle'
import { AnimateIn } from '@/components/animation/AnimationIn'
import { ExternalLink, ChevronDown, ChevronUp } from 'lucide-react'
import { useState } from 'react'
import Image from 'next/image'

export default function Home() {
  const visibleProjects = projects
  const [isExperienceExpanded, setIsExperienceExpanded] = useState(false)
  const initialExperienceCount = 2
  const visibleExperience = isExperienceExpanded
    ? experience
    : experience.slice(0, initialExperienceCount)

  return (
    <main className='max-w-xl mx-auto px-4 py-4 mt-16'>
      <AnimateIn variant='fadeUp'>
        <section className='mb-12'>
          <AnimateIn variant='fadeUp' delay={0.2}>
            <h1 className='text-xl font-medium tracking-tight mb-8 flex items-baseline justify-between'>
              <span>Hey, I&apos;m Suryansh</span>
              <ThemeToggle />
            </h1>
          </AnimateIn>
          <AnimateIn variant='fadeUp' delay={0.4}>
            <p className='text-sm text-zinc-600 dark:text-zinc-400 max-w-xl mb-6'>
              Final-year Computer Science student at Newcastle University,
              graduating June 2026 with a First Class. Previously a Software
              Engineering Placement Student at Oxford Instruments (Andor),
              shipping production features in C# and C++ for a real-time
              scientific acquisition platform used in research labs worldwide.
              I build across systems, mobile, and full-stack — from on-device
              LLM inference to cross-platform apps and CI/CD pipelines.
            </p>
          </AnimateIn>

          <AnimateIn variant='fadeUp' delay={0.6}>
            <div className='flex items-center gap-5'>
              <SocialMedia />
            </div>
          </AnimateIn>
        </section>
      </AnimateIn>

      <AnimateIn variant='fadeUp' delay={0.2}>
        <section className='mb-12'>
          <AnimateIn variant='reveal' delay={0.3}>
            <h2 className='text-lg font-medium tracking-tight mb-4 inline-block'>
              Projects
            </h2>
          </AnimateIn>
          <div className='space-y-8'>
            <ul className='space-y-8'>
              {visibleProjects.map((project, index) => {
                const delay = 0.3 + index * 0.1
                return (
                  <AnimateIn key={index} variant='fadeLeft' delay={delay}>
                    <li className='group hover:translate-x-1 transition-all duration-300 ease-out'>
                      <div className='flex items-baseline justify-between mb-1'>
                        <h3 className='text-md font-medium'>{project.title}</h3>
                        <div className='flex flex-row gap-2'>
                          {project.github ? (
                            <a
                              href={project.github}
                              target='_blank'
                              rel='noopener noreferrer'
                              className='flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors'
                            >
                              GitHub <ExternalLink className='w-3 h-3' />
                            </a>
                          ) : null}
                          {project.link ? (
                            <a
                              href={project.link}
                              target='_blank'
                              rel='noopener noreferrer'
                              className='flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors'
                            >
                              View <ExternalLink className='w-3 h-3' />
                            </a>
                          ) : null}
                        </div>
                      </div>
                      <p className='text-sm text-zinc-500 dark:text-zinc-400 mb-2'>
                        {project.description}
                      </p>
                      <div className='flex flex-wrap gap-2'>
                        {project.technologies.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className='text-xs text-zinc-400 dark:text-zinc-500'
                          >
                            {tech}
                            {techIndex < project.technologies.length - 1
                              ? ' /'
                              : ''}
                          </span>
                        ))}
                      </div>
                    </li>
                  </AnimateIn>
                )
              })}
            </ul>
          </div>
        </section>
      </AnimateIn>

      <AnimateIn variant='fadeUp' delay={0.4}>
        <section className='mb-12'>
          <AnimateIn variant='reveal' delay={0.5}>
            <h2 className='text-lg font-medium tracking-tight mb-4 inline-block'>
              Experience
            </h2>
          </AnimateIn>
          <div className='space-y-8'>
            <ul className='space-y-8'>
              {visibleExperience.map((job, index) => {
                const delay =
                  0.5 +
                  (index < initialExperienceCount
                    ? index
                    : index - initialExperienceCount) *
                    0.1
                return (
                  <AnimateIn key={index} variant='fadeLeft' delay={delay}>
                    <li className='group hover:translate-x-1 transition-all duration-300 ease-out'>
                      <div className='flex flex-col sm:flex-row sm:items-baseline justify-between mb-1'>
                        <h3 className='text-md font-medium'>
                          {job.role} {job.role === 'Co-Founder' ? 'at' : 'at'}{' '}
                          {job.company}
                        </h3>
                        <span className='text-xs text-zinc-400 dark:text-zinc-500'>
                          {job.period}
                        </span>
                      </div>
                      <p className='text-sm text-zinc-500 dark:text-zinc-400 mb-2'>
                        {job.description}
                      </p>
                      <div className='flex flex-wrap gap-2'>
                        {job.technologies.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className='text-xs text-zinc-400 dark:text-zinc-500'
                          >
                            {tech}
                            {techIndex < job.technologies.length - 1
                              ? ' /'
                              : ''}
                          </span>
                        ))}
                      </div>
                    </li>
                  </AnimateIn>
                )
              })}
            </ul>
            {experience.length > initialExperienceCount && (
              <button
                onClick={() => setIsExperienceExpanded(!isExperienceExpanded)}
                className='flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors mx-auto'
              >
                {isExperienceExpanded ? (
                  <>
                    Show Less <ChevronUp className='w-4 h-4' />
                  </>
                ) : (
                  <>
                    Show More Experience <ChevronDown className='w-4 h-4' />
                  </>
                )}
              </button>
            )}
          </div>
        </section>
      </AnimateIn>

      <AnimateIn variant='fadeUp' delay={0.6}>
        <section className='mb-12'>
          <AnimateIn variant='reveal' delay={0.7}>
            <h2 className='text-lg font-medium tracking-tight mb-4 inline-block'>
              Tools & Stack
            </h2>
          </AnimateIn>
          <div className='grid grid-cols-5 sm:grid-cols-7 gap-y-6 gap-x-4'>
            {tools.map(({ logo, title }, index) => (
              <AnimateIn key={index} variant='scale' delay={0.7 + index * 0.03}>
                <div className='flex flex-col items-center group'>
                  <div className='relative h-6 w-6 sm:h-8 sm:w-8 mb-3 transition-all duration-300 ease-out group-hover:scale-110 group-hover:-translate-y-1'>
                    <Image
                      src={logo}
                      alt={`${title} logo`}
                      fill
                      className='object-contain drop-shadow-md'
                      loading='eager'
                    />
                  </div>
                  <span className='text-xs text-zinc-500 dark:text-zinc-400 text-center whitespace-nowrap'>
                    {title}
                  </span>
                </div>
              </AnimateIn>
            ))}
          </div>
        </section>
      </AnimateIn>

      <AnimateIn variant='fadeUp' delay={0.8}>
        <footer className='pt-4 text-xs text-zinc-400 dark:text-zinc-500 flex justify-between items-center'>
          <div>suryansshh.cloud</div>
          <div>Built with Next.js</div>
        </footer>
      </AnimateIn>
    </main>
  )
}

const projects = [
  {
    title: '1nm – On-Device LLM Flutter Plugin',
    description:
      'Open-source Flutter plugin that simplifies integrating llama.cpp-based language models into Android apps, abstracting native setup and enabling local LLM inference via a simple API. 7 GitHub stars.',
    github: 'https://github.com/SxryxnshS5/onenm_local_llm',
    link: 'https://pub.dev',
    technologies: ['C++', 'Dart', 'Kotlin', 'Flutter', 'llama.cpp'],
  },
  {
    title: 'Convolution Image Processor',
    description:
      'WPF application with a custom convolution engine built from scratch, enabling real-time image processing with adjustable kernel parameters using the MVVM pattern.',
    github: 'https://github.com/SxryxnshS5/ConvolutionImageProcessor',
    technologies: ['C#', 'WPF', 'XAML', 'MVVM'],
  },
  {
    title: 'Rangined – Image Processing Tool',
    description:
      'Batch image processor with 98.6% speed improvement from v1 to v2 via multithreading and direct memory access. Supports grayscale conversion and ZIP compression.',
    github: 'https://github.com/SxryxnshS5/Rangined-Image_Processing_Tool',
    technologies: ['C#', 'XAML', 'Multithreading'],
  },
  {
    title: 'Python Playwright StockScraper API',
    description:
      'Flask API that scrapes real-time Indian stock data using Playwright and BeautifulSoup, with automated updates via GitHub Actions and deployment on Render.',
    github: 'https://github.com/SxryxnshS5/Python-Playwright-StockScraper-API',
    technologies: ['Python', 'Flask', 'Playwright', 'BeautifulSoup', 'GitHub Actions'],
  },
  {
    title: 'QuickDoc Manager',
    description:
      'Offline-first document organiser built with Flutter for iOS and Android, letting users group files into topic-based spaces with optional per-person organisation.',
    link: 'https://apps.apple.com',
    technologies: ['Flutter', 'Dart', 'iOS', 'Android'],
  },
  {
    title: 'Raah – Social Travel App',
    description:
      'Cross-platform travel logging app with interactive maps, Firestore, auth, real-time messaging, and analytics. Live on the Play Store.',
    link: 'https://play.google.com',
    technologies: ['Flutter', 'Dart', 'Firebase', 'Firestore'],
  },
]

const experience = [
  {
    role: 'App Development Intern',
    company: 'Additive Intelligence',
    period: 'Feb 2026 – Present',
    description:
      'Building a Swift iOS application for clinical facial analysis at a medical AI startup, integrating third-party 3D face-scanning libraries and consuming REST APIs for secure data transfer.',
    technologies: ['Swift', 'iOS', 'REST APIs'],
  },
  {
    role: 'Software Engineering Placement Student',
    company: 'Oxford Instruments – Andor',
    period: 'Jul 2024 – Jun 2025',
    description:
      'Built and shipped production features for Fusion, a real-time scientific acquisition platform deployed in research labs worldwide. Developed a scratch-built C++ algorithm improving processing speed by ~80%. Owned an end-to-end hardware–software integration project from design to production. Nominated for Placement Student of the Year; awarded company tuition fee sponsorship.',
    technologies: ['C#', 'C++', 'WPF', 'XAML', 'NUnit', 'Moq', 'Azure DevOps', 'TeamCity', 'Docker', 'TDD'],
  },
  {
    role: 'E-Commerce Web Developer',
    company: 'Hexis Lab',
    period: 'Oct 2024 – Mar 2025',
    description:
      'Managed and optimised Shopify and WordPress sites, growing organic traffic by ~400% through SEO and performance tuning. Reduced page load time by ~2.1s via theme customisation and asset optimisation. Nominated for Intern of the Year.',
    technologies: ['Shopify', 'Liquid', 'WordPress', 'JavaScript', 'SEO'],
  },
  {
    role: 'Full-Stack Web Developer Intern',
    company: 'Newcastle University – School of ECLS',
    period: 'Oct 2023 – Apr 2024',
    description:
      'Rebuilt and deployed a production academic journal platform, improving branding, usability, and maintainability. Also coded a TMD clinical questionnaire now used by the Royal College of Surgeons of England.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'CMS'],
  },
  {
    role: 'Full-Stack Web Developer Intern',
    company: 'The Naked Baking Company',
    period: 'Feb 2023 – Apr 2023',
    description:
      'Designed and built a complete e-commerce website with fulfilment API integration, enabling the company\'s online operations and streamlining order processing.',
    technologies: ['Shopify', 'Liquid', 'JavaScript'],
  },
  {
    role: 'Co-Founder & Full-Stack Developer',
    company: 'Zerdence Technologies LLP',
    period: 'May 2020 – Sep 2022',
    description:
      'Co-founded a web agency generating ₹200,000+ in revenue, building and delivering websites for 10+ clients across SMEs and schools. Led a team of 4–5 professionals.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'WordPress', 'Flutter'],
  },
]

const tools = [
  {
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg',
    title: 'C#',
  },
  {
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg',
    title: 'C++',
  },
  {
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dotnetcore/dotnetcore-original.svg',
    title: '.NET Core',
  },
  {
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg',
    title: 'Flutter',
  },
  {
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dart/dart-original.svg',
    title: 'Dart',
  },
  {
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/swift/swift-original.svg',
    title: 'Swift',
  },
  {
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuredevops/azuredevops-original.svg',
    title: 'Azure DevOps',
  },
  {
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg',
    title: 'Docker',
  },
  {
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
    title: 'Python',
  },
  {
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flask/flask-original.svg',
    title: 'Flask',
  },
  {
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg',
    title: 'Firebase',
  },
  {
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
    title: 'JavaScript',
  },
  {
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
    title: 'TypeScript',
  },
  {
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
    title: 'React',
  },
  {
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
    title: 'TailwindCSS',
  },
  {
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
    title: 'Git',
  },
  {
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/githubactions/githubactions-original.svg',
    title: 'GitHub Actions',
  },
  {
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg',
    title: 'Figma',
  },
]
