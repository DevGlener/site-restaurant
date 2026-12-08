import Image from 'next/image'

import { Container } from './style'

export default function Home() {
  return (
    <Container>
      <Image src="/logo.svg" alt="imagem da logo" width={126} height={58} />
      <h1>
        Viva experiências gastronômicas <br />
        no conforto da sua casa
      </h1>
    </Container>
  )
}
