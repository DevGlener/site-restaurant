// import Image from 'next/image'
// import { ReactNode } from 'react'

// import { Information, FirstOption, SecondOption, ThirdOption } from './style'
// import Button from '../Button'

// type Props = {
//   imageProps?: {
//     src: string
//     width: number
//     height: number
//     alt: string
//   }
//   children?: ReactNode
//   className?: string
//   title?: string
//   info?: string
//   notice?: number
//   icon?: ReactNode
//   type: 'first-option' | 'second-option' | 'third-option'
// }

// const Card = ({ children, className, icon, info, notice, title, type, imageProps }: Props) => {
//   if (type === 'first-option') {
//     return (
//       <FirstOption className={className}>
//         {imageProps && (
//           <Image
//             src={imageProps.src}
//             alt={imageProps.alt}
//             width={imageProps.width}
//             height={imageProps.height}
//           />
//         )}
//         <Information>
//           <div className="information">
//             {title && <h2>{title}</h2>}
//             <div className="classification">
//               {notice && <span>{notice}</span>}
//               {icon && <span>{icon}</span>}
//             </div>
//           </div>
//           {children && <p>{children}</p>}
//           <Button type="first-option">Saiba mais</Button>
//         </Information>
//       </FirstOption>
//     )
//   }

//   if (type === 'second-option') {
//     return (
//       <SecondOption className={className}>
//         {imageProps && (
//           <Image
//             src={imageProps.src}
//             alt={imageProps.alt}
//             width={imageProps.width}
//             height={imageProps.height}
//           />
//         )}
//         {title && <h2>{title}</h2>}
//         {children && <p>{children}</p>}
//       </SecondOption>
//     )
//   }

//   if (type === 'third-option') {
//     return (
//       <ThirdOption className={className}>
//         {imageProps && (
//           <Image
//             src={imageProps.src}
//             alt={imageProps.alt}
//             width={imageProps.width}
//             height={imageProps.height}
//           />
//         )}
//         <div className="content">
//           {title && <h2>{title}</h2>}
//           {children && <p>{children}</p>}
//           {info && <span>{info}</span>}
//         </div>
//       </ThirdOption>
//     )
//   }

//   return null
// }

// export default Card

import Image from 'next/image'
import { ReactNode } from 'react'

import { Information, FirstOption, SecondOption, ThirdOption } from './style'
import Button from '../Button'

type Props = {
  imageProps?: {
    src: string
    width: number
    height: number
    alt: string
  }
  children?: ReactNode
  className?: string
  title?: string
  info?: string
  notice?: number
  icon?: ReactNode
  type: 'first-option' | 'second-option' | 'third-option'
}

const Card = ({ children, className, icon, info, notice, title, type, imageProps }: Props) => {
  if (type === 'first-option') {
    return (
      <FirstOption className={className}>
        {imageProps && (
          <Image
            src={imageProps.src}
            alt={imageProps.alt}
            width={imageProps.width}
            height={imageProps.height}
          />
        )}
        <Information>
          <div className="information">
            {title && <h2>{title}</h2>}
            <div className="classification">
              {notice && <span>{notice}</span>}
              {icon && <span>{icon}</span>}
            </div>
          </div>
          {children && <div className="description">{children}</div>}
          <Button type="first-option">Saiba mais</Button>
        </Information>
      </FirstOption>
    )
  }

  if (type === 'second-option') {
    return (
      <SecondOption className={className}>
        {imageProps && (
          <Image
            src={imageProps.src}
            alt={imageProps.alt}
            width={imageProps.width}
            height={imageProps.height}
          />
        )}
        {title && <h2>{title}</h2>}
        {children && <div className="description">{children}</div>}
      </SecondOption>
    )
  }

  if (type === 'third-option') {
    return (
      <ThirdOption className={className}>
        {imageProps && (
          <Image
            src={imageProps.src}
            alt={imageProps.alt}
            width={imageProps.width}
            height={imageProps.height}
          />
        )}
        <div className="content">
          {title && <h2>{title}</h2>}
          {children && <div className="description">{children}</div>}
          {info && <span>{info}</span>}
        </div>
      </ThirdOption>
    )
  }

  return null
}

export default Card
