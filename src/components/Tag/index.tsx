import { ReactNode } from 'react'
import { Container } from './style'

type Props = {
  children?: ReactNode
  className?: string
}

const Tag = ({ children, className }: Props) => {
  return <Container className={className}>{children}</Container>
}

export default Tag
