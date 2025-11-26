import Link from 'next/link'
import {getDictionary} from '../../dictionaries/common'
import {Instagram, Twitter, Facebook} from 'lucide-react'
import Logo from '../shared/Logo'

export default async function Footer() {
  const dict = await getDictionary()

  return (
    <footer className="bg-sadeem-darker border-t border-white/5 mt-30 pt-24 pb-12 text-sadeem-light">
      <div className="container flex flex-col items-center text-center">
        <div className="flex flex-col items-center gap-3 mb-10">
          <Logo className="w-26 md:w-50 h-27" />

          <p className="text-sadeem-gray text-lg max-w-md font-light leading-relaxed">
            {dict.footer.slogan}
          </p>
        </div>

        <div className="flex gap-6 mb-12">
          <SocialLink href="#" icon={<Instagram className="w-5 h-5" />} />
          <SocialLink href="#" icon={<Twitter className="w-5 h-5" />} />
          <SocialLink href="#" icon={<Facebook className="w-5 h-5" />} />
        </div>

        <nav className="flex flex-wrap justify-center gap-8 mb-16">
          <FooterLink href="/">{dict.footer.links.home}</FooterLink>
          <FooterLink href="/products">{dict.footer.links.products}</FooterLink>
          <FooterLink href="/about">{dict.footer.links.about}</FooterLink>
          <FooterLink href="/contact">{dict.footer.links.contact}</FooterLink>
        </nav>

        <div className="border-t border-white/10 pt-8 w-full max-w-3xl flex flex-col items-center gap-6">
          {/* روابط قانونية (الجديد) */}
          <div className="flex flex-wrap justify-center gap-6 text-xs md:text-sm text-gray-500">
            <Link href="/privacy" className="hover:text-white transition-colors">
              {dict.legal.sidebar.privacy}
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              {dict.legal.sidebar.terms}
            </Link>
            <Link href="/returns" className="hover:text-white transition-colors">
              {dict.legal.sidebar.returns}
            </Link>
          </div>

          <p className="text-[13px] text-gray-600 font-mono">
            &copy; {new Date().getFullYear()} Sadeem Brand. {dict.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  )
}

function FooterLink({href, children}: {href: string; children: React.ReactNode}) {
  return (
    <Link
      href={href}
      className="text-[15px] font-medium text-gray-400 hover:text-white transition-colors duration-200 hover:underline underline-offset-8 decoration-1"
    >
      {children}
    </Link>
  )
}

function SocialLink({href, icon}: {href: string; icon: React.ReactNode}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="p-3 bg-white/5 rounded-full hover:bg-white hover:text-sadeem-darker transition-all duration-300 text-gray-400 hover:scale-110 border border-transparent hover:border-white/20"
    >
      {icon}
    </a>
  )
}
