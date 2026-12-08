import Card from '@/components/Card'
import { Container } from './style'
import { FaStar } from 'react-icons/fa'

export default function Home() {
  return (
    <Container className="container">
      <ul>
        <li>
          <Card
            title="Hioki Sushi "
            notice={4.8}
            icon={<FaStar color="yellow" size={22} />}
            type="first-option"
            imageProps={{
              src: '/imagem.png',
              alt: 'imagem do sushi',
              width: 472,
              height: 218
            }}
          >
            Peça já o melhor da culinária japonesa no conforto da sua casa! Sushis <br />
            frescos, sashimis deliciosos e pratos quentes irresistíveis. Entrega <br />
            rápida, embalagens cuidadosas e qualidade garantida. <br />
            Experimente o Japão sem sair do lar com nosso delivery!
          </Card>
        </li>
        <li>
          <Card
            title="Hioki Sushi "
            notice={4.8}
            icon={<FaStar color="yellow" size={22} />}
            type="first-option"
            imageProps={{
              src: '/imagem.png',
              alt: 'imagem do sushi',
              width: 472,
              height: 218
            }}
          >
            Peça já o melhor da culinária japonesa no conforto da sua casa! Sushis <br />
            frescos, sashimis deliciosos e pratos quentes irresistíveis. Entrega <br />
            rápida, embalagens cuidadosas e qualidade garantida. <br />
            Experimente o Japão sem sair do lar com nosso delivery!
          </Card>
        </li>
        <li>
          <Card
            title="Hioki Sushi "
            notice={4.8}
            icon={<FaStar color="yellow" size={22} />}
            type="first-option"
            imageProps={{
              src: '/imagem.png',
              alt: 'imagem do sushi',
              width: 472,
              height: 218
            }}
          >
            Peça já o melhor da culinária japonesa no conforto da sua casa! Sushis <br />
            frescos, sashimis deliciosos e pratos quentes irresistíveis. Entrega <br />
            rápida, embalagens cuidadosas e qualidade garantida. <br />
            Experimente o Japão sem sair do lar com nosso delivery!
          </Card>
        </li>
        <li>
          <Card
            title="Hioki Sushi "
            notice={4.8}
            icon={<FaStar color="yellow" size={22} />}
            type="first-option"
            imageProps={{
              src: '/imagem.png',
              alt: 'imagem do sushi',
              width: 472,
              height: 218
            }}
          >
            Peça já o melhor da culinária japonesa no conforto da sua casa! Sushis <br />
            frescos, sashimis deliciosos e pratos quentes irresistíveis. Entrega <br />
            rápida, embalagens cuidadosas e qualidade garantida. <br />
            Experimente o Japão sem sair do lar com nosso delivery!
          </Card>
        </li>
      </ul>
    </Container>
  )
}
