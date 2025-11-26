import {getDictionary} from '../dictionaries/common'
import {Button} from '@/components/ui/button'
import {Input} from '@/components/ui/input'
import {Textarea} from '@/components/ui/textarea'
import {Label} from '@/components/ui/label'
import {Instagram, Twitter, Facebook, Mail} from 'lucide-react'

export default async function ContactPage() {
  const dict = await getDictionary()

  return (
    <main className="min-h-screen bg-sadeem-dark text-sadeem-light pt-32 pb-20">
      <div className="container">
        {/* العنوان الرئيسي */}
        <div className="mb-16 max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 font-sans tracking-wide">
            {dict.contactPage.title}
          </h1>
          <p className="text-xl text-sadeem-gray font-light leading-relaxed">
            {dict.contactPage.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-12 gap-12 lg:gap-24 items-start">
          {/* 1. نموذج الاتصال (Form) */}
          <div className="md:col-span-7 bg-sadeem-card p-8 md:p-10 rounded-sm border border-white/5">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sadeem-gray">
                    {dict.contactPage.form.name}
                  </Label>
                  <Input
                    id="name"
                    className="bg-[#0B1019] border-white/10 focus:border-white/30 text-white h-12"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sadeem-gray">
                    {dict.contactPage.form.email}
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    className="bg-[#0B1019] border-white/10 focus:border-white/30 text-white h-12"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-sadeem-gray">
                  {dict.contactPage.form.message}
                </Label>
                <Textarea
                  id="message"
                  className="bg-[#0B1019] border-white/10 focus:border-white/30 text-white min-h-[150px] resize-none"
                />
              </div>

              <Button
                size="lg"
                className="w-full md:w-auto bg-white text-sadeem-dark hover:bg-gray-200 rounded-sm text-base px-8"
              >
                {dict.contactPage.form.submit}
              </Button>
            </form>
          </div>

          {/* 2. معلومات التواصل (Info) */}
          <div className="md:col-span-5 space-y-12 mt-4 md:mt-0">
            {/* البريد الإلكتروني */}
            <div>
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Mail className="w-5 h-5 text-sadeem-gray" />
                {dict.contactPage.email}
              </h3>
              <a
                href="mailto:hello@sadeem.com"
                className="text-2xl md:text-3xl font-light text-sadeem-light hover:text-white transition border-b border-white/10 pb-1 hover:border-white"
              >
                hello@sadeem.com
              </a>
            </div>

            {/* السوشيال ميديا */}
            <div>
              <h3 className="text-lg font-bold text-white mb-6">{dict.contactPage.socials}</h3>
              <div className="flex flex-col gap-4">
                <SocialLink href="#" icon={<Instagram />} label="Instagram" />
                <SocialLink href="#" icon={<Twitter />} label="Twitter / X" />
                <SocialLink href="#" icon={<Facebook />} label="Facebook" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

// مكون صغير لروابط السوشيال
function SocialLink({href, icon, label}: {href: string; icon: React.ReactNode; label: string}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="flex items-center gap-4 text-sadeem-gray hover:text-white transition group"
    >
      <span className="p-3 bg-sadeem-card rounded-full border border-white/5 group-hover:border-white/20 transition">
        {icon}
      </span>
      <span className="text-lg font-light">{label}</span>
    </a>
  )
}
