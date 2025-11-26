import Image from 'next/image'
import Link from 'next/link'

interface LogoProps {
  className?: string
}
export default function Logo({className}: LogoProps) {
  return (
    <div className={`relative w-24 md:w-25 h-12 ${className}`}>
      <Link href="/" className="">
        <Image
          src="/images/logo_7.png"
          alt="SADEEM"
          fill
          className="object-cover w-24 md:w-25"
          priority={true}
        />
      </Link>
    </div>
  )
}
