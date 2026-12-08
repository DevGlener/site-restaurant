import Image from 'next/image'

import { ReactNode } from 'react'

import { Container, Information } from './style'

type Props = {
  image: string
  widthImage: number
  heightImage: number
  altImage: string
  children?: ReactNode
  className?: string
  title?: string
  info?: string
  notice?: number
  icon?: ReactNode
  type: 'first-option' | 'second-option' | 'third-option'
}

const Card = ({
  children,
  className,
  icon,
  image,
  info,
  notice,
  title,
  widthImage,
  heightImage,
  altImage,
  type
}: Props) => {
  if (type === 'first-option') {
    return (
      <Container className={className}>
        {image && <Image src={image} alt={altImage} width={widthImage} height={heightImage} />}
        <Information>
          {title && <h2>{title}</h2>}
          <div className="infos-notice">
            {notice && <h2>{notice}</h2>}
            {icon && <span>{icon}</span>}
          </div>
        </Information>
        {children && <p>{children}</p>}
      </Container>
    )
  }
}

export default Card
