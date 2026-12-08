import Image from 'next/image'
import { ImInstagram } from 'react-icons/im'
import { FaFacebookF } from 'react-icons/fa'
import { FaTwitter } from 'react-icons/fa'
import { Container } from './style'

export default function Home() {
  return (
    <Container>
      <div>
        <Image src="/logo.svg" alt="imagem da logo" width={126} height={58} />
        <div className="icons">
          <span>
            <ImInstagram color="#FFF" />
          </span>
          <span>
            <FaFacebookF color="#FFF" />
          </span>
          <span>
            <FaTwitter color="#FFF" />
          </span>
        </div>
      </div>
      <p>
        A efood é uma plataforma para divulgação de estabelecimentos, a responsabilidade pela
        entrega, qualidade <br />
        dos produtos é toda do estabelecimento contratado.
      </p>
    </Container>
  )
}
