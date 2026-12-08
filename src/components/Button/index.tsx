import { ReactNode } from 'react'
import { FirstOption, SecondOption } from './style'
import Link from 'next/link'

type Props = {
  children?: ReactNode
  className?: string
  type: 'first-option' | 'second-option' | 'third-option'
}

const Button = ({ type, children, className }: Props) => {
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
        <SecondOption className={className}>{children}</SecondOption>
      </Link>
    )
  }
}

export default Button
