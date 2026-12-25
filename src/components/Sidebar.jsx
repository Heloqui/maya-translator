'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLang } from '@/lib/lang'
import LangToggle from './LangToggle'

const PRIMARY = [
  { href: '/',              icon: '🏠', key: 'home' },
  { href: '/syllabary',     icon: '𐊀', key: 'syllabary' },
  { href: '/dictionary',    icon: '📖', key: 'dictionary' },
  { href: '/transliterator',icon: '✏️', key: 'transliterator' },
]

const MORE_ITEMS = [
  { href: '/calendar',      icon: '📅', key: 'calendar' },
  { href: '/math',          icon: '🔢', key: 'math' },
  { href: '/name',          icon: '✍️', key: 'yourName' },
  { href: '/inscriptions',  icon: '🏛️', key: 'inscriptions' },
  { href: '/sites',         icon: '🗺️', key: 'sites' },
  { href: '/quiz',          icon: '❓', key: 'quiz' },
  { href: '/birthday',      icon: '🎂', key: 'birthday' },
]

const ALL_NAV = [...PRIMARY, ...MORE_ITEMS]

export default function Sidebar() {
  const pathname = usePathname()
  const { t } = useLang()
  const [drawerOpen, setDrawerOpen] = useState(false)

  // More tab is "active" when current page is one of the drawer items
  const moreActive = MORE_ITEMS.some(item => item.href === pathname)

  return (
    <>
      {/* ── Desktop sidebar (unchanged) ── */}
      <nav className="hidden md:flex fixed left-0 top-0 bottom-0 w-14 bg-maya-darker flex-col items-center py-3 gap-2 border-r border-maya-surface z-50">
        {ALL_NAV.map(({ href, icon, key }) => {
          const active = pathname === href
          return (
            <Link
              key={href}
              href={href}
              title={t[key]}
              className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg transition-colors ${
                active ? 'bg-maya-gold text-maya-bg' : 'bg-maya-surface text-maya-muted hover:bg-maya-border'
              }`}
            >
              {icon}
            </Link>
          )
        })}
        <div className="flex-1" />
        <LangToggle />
      </nav>

      {/* ── Mobile bottom tab bar ── */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-maya-darker flex items-center justify-around border-t border-maya-surface z-50">
        {PRIMARY.map(({ href, icon, key }) => {
          const active = pathname === href
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center gap-0.5 ${active ? 'text-maya-gold' : 'text-maya-muted'}`}
            >
              <span className="text-xl">{icon}</span>
              <span className="text-[10px]">{t[key]}</span>
            </Link>
          )
        })}

        {/* More button */}
        <button
          onClick={() => setDrawerOpen(prev => !prev)}
          aria-label={t.more ?? 'More'}
          aria-expanded={drawerOpen}
          aria-haspopup="dialog"
          className={`flex flex-col items-center gap-0.5 ${moreActive ? 'text-maya-gold' : 'text-maya-muted'}`}
        >
          <span className="text-xl">☰</span>
          <span className="text-[10px]">{t.more ?? 'More'}</span>
        </button>
      </nav>

      {/* ── More drawer (mobile only) ── */}
      {drawerOpen && (
        <>
          {/* Backdrop */}
          <div
            className="md:hidden fixed inset-0 bg-black/60 z-40"
            onClick={() => setDrawerOpen(false)}
          />

          {/* Bottom sheet */}
          <div className="md:hidden fixed bottom-16 left-0 right-0 bg-maya-darker border-t border-maya-surface rounded-t-2xl z-50 p-4">
            <div className="w-10 h-1 bg-maya-surface rounded-full mx-auto mb-4" />

            {/* 2-column grid of drawer items */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              {MORE_ITEMS.map(({ href, icon, key }) => {
                const active = pathname === href
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setDrawerOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl ${
                      active ? 'bg-maya-gold/20 text-maya-gold' : 'bg-maya-surface text-maya-muted'
                    }`}
                  >
                    <span className="text-xl">{icon}</span>
                    <span className="text-sm">{t[key]}</span>
                  </Link>
                )
              })}
            </div>

            {/* Language toggle */}
            <div className="flex justify-center pt-2 border-t border-maya-surface">
              <LangToggle />
            </div>
          </div>
        </>
      )}
    </>
  )
}
