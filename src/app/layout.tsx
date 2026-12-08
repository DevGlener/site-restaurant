import type { Metadata } from 'next'
import StyledComponentsRegistry from '@/lib/registry'
import { GlobalStyle } from '@/styles/GlobalStyles'
import { Roboto } from 'next/font/google'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const Robotoo = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-Roboto'
})

export const metadata: Metadata = {
  title: 'Meu projeto',
  description: 'Projeto com Next.js e styled-components'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={Robotoo.variable}>
      <body>
        <StyledComponentsRegistry>
          <GlobalStyle />
          <Header />
          {children}
          <Footer />
        </StyledComponentsRegistry>
      </body>
    </html>
  )
}
