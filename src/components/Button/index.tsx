import { ReactNode } from 'react'
import { FirstOption, SecondOption, ThirdOption } from './style'
import Link from 'next/link'

type Props = {
  children?: ReactNode
  className?: string
  onClick?: () => void
  type: 'first-option' | 'second-option' | 'third-option'
}

const Button = ({ type, children, className, onClick }: Props) => {
  if (type === 'first-option') {
    return (
      <Link href={'/profile'}>
        <FirstOption className={className}>{children}</FirstOption>
      </Link>
    )
  }
  if (type === 'second-option') {
    return (
      <Link href={'/profile'}>
        <SecondOption onClick={onClick} className={className}>
          {children}
        </SecondOption>
      </Link>
    )
  }
  if (type === 'third-option') {
    return (
      <Link href={'/profile'}>
        <ThirdOption onClick={onClick} className={className}>
          {children}
        </ThirdOption>
      </Link>
    )
  }
}

export default Button
