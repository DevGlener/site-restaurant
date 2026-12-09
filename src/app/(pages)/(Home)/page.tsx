'use client'

import Card from '@/components/Card'
import { Container } from './style'
import { FaStar } from 'react-icons/fa'
import { useEffect } from 'react'
import Tag from '@/components/Tag'

export default function Home() {
  useEffect(() => {
    fetch('https://api-ebac.vercel.app/api/efood/restaurantes', {
      method: 'GET'
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data)
      })
  }, [])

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
            <div className="tags">
              <Tag>Destaque da Semana</Tag>
              <Tag>Italiana</Tag>
            </div>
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
