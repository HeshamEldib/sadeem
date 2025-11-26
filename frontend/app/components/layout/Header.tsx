import Link from 'next/link'
import Logo from '../shared/Logo'
import {Button} from '@/components/ui/button'
import LanguageToggle from '../shared/LanguageToggle'
import {getDictionary} from '../../dictionaries/common'
import CartButton from '../cart/CartButton'

export default async function Header() {
  const dict = await getDictionary()

  return (
    <header className="fixed z-50 w-full top-0 bg-background backdrop-blur-md border-b border-white/10 pe-[var(--removed-body-scroll-bar-size)]">
      <div className="container h-20 flex items-center justify-between">
        <Logo />

        <div className="flex items-center gap-2 sm:gap-6">
          <nav className="hidden md:block">
            <ul className="flex items-center gap-6 text-base font-semibold text-gray-300">
              <li>
                <Link href="/" className="hover:text-white transition duration-200">
                  {dict.header.home}
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-white transition duration-200">
                  {dict.header.products}
                </Link>
              </li>
            </ul>
          </nav>

          <div className="hidden md:block w-px h-5 bg-white/20"></div>

          <div className="flex items-center gap-1 sm:gap-3 text-white">
            {/* 1. زر اللغة */}
            <LanguageToggle />

            {/* 2. زر البحث */}
            <Link href="/search">
              <Button variant="ghost" size="icon" aria-label="بحث">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-5!"
                >
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.3-4.3"></path>
                </svg>
              </Button>
            </Link>

            {/* 3. زر السلة */}
            <CartButton />
          </div>
        </div>
      </div>
    </header>
  )
}
