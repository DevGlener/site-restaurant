'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { HomeHeader, ProfileHeader } from './style'

export default function Header() {
  const pathname = usePathname()
  const goProfile = pathname.startsWith('/profile')

  if (goProfile) {
    return (
      <ProfileHeader>
        <div className="container">
          <span>Restaurantes</span>
          <Link href="/">
            <Image src="/logo.svg" alt="efood" width={125} height={58} />
          </Link>
          <span>0 produto(s) no carrinho</span>
        </div>
        <div className="capa">
          <div className="names">
            <h2>
              <span>Italiana</span>
            </h2>
            <h2>La Dolce Vita Trattoria</h2>
          </div>
        </div>
      </ProfileHeader>
    )
  }

  return (
    <HomeHeader>
      <div className="container">
        <Image src="/logo.svg" alt="efood" width={125} height={58} />
        <h1>
          Viva experiências gastronômicas <br />
          no conforto da sua casa
        </h1>
      </div>
    </HomeHeader>
  )
}
