'use client'

import Card from '@/components/Card'

import { Main, Overlay } from './style'
import Button from '@/components/Button'
import { useState } from 'react'
import Sidebar from '@/components/sidebar'

export default function Profile() {
  const [isOpenModal, setIsOpenModal] = useState(false)
  const [isOpenSidebar, setIsOpenSidebar] = useState(false)

  function toggleSidebar() {
    setIsOpenSidebar((open) => !open)
    setIsOpenModal(false)
  }

  function toggleModal() {
    setIsOpenModal((open) => !open)
  }

  return (
    <Main className="container">
      <ul>
        <li>
          <Card
            title="Pizza Marguerita"
            type="second-option"
            imageProps={{ src: '/image-pizza.png', alt: 'imagem', width: 304, height: 166 }}
          >
            A clássica Marguerita: molho de tomate suculento, mussarela derretida, manjericão fresco
            e um toque de azeite. Sabor e simplicidade!
            <Button type="second-option" onClick={toggleModal}>
              Adicionar ao carrinho - R$ 60,90
            </Button>
          </Card>
        </li>
        <li>
          <Card
            title="Pizza Marguerita"
            type="second-option"
            imageProps={{ src: '/image-pizza.png', alt: 'imagem', width: 304, height: 166 }}
          >
            A clássica Marguerita: molho de tomate suculento, mussarela derretida, manjericão fresco
            e um toque de azeite. Sabor e simplicidade!
            <Button type="second-option" onClick={toggleModal}>
              Adicionar ao carrinho - R$ 60,90
            </Button>
          </Card>
        </li>
        <li>
          <Card
            title="Pizza Marguerita"
            type="second-option"
            imageProps={{ src: '/image-pizza.png', alt: 'imagem', width: 304, height: 166 }}
          >
            A clássica Marguerita: molho de tomate suculento, mussarela derretida, manjericão fresco
            e um toque de azeite. Sabor e simplicidade!
            <Button type="second-option" onClick={toggleModal}>
              Adicionar ao carrinho - R$ 60,90
            </Button>
          </Card>
        </li>
        <li>
          <Card
            title="Pizza Marguerita"
            type="second-option"
            imageProps={{ src: '/image-pizza.png', alt: 'imagem', width: 304, height: 166 }}
          >
            A clássica Marguerita: molho de tomate suculento, mussarela derretida, manjericão fresco
            e um toque de azeite. Sabor e simplicidade!
            <Button type="second-option" onClick={toggleModal}>
              Adicionar ao carrinho - R$ 60,90
            </Button>
          </Card>
        </li>
        <li>
          <Card
            title="Pizza Marguerita"
            type="second-option"
            imageProps={{ src: '/image-pizza.png', alt: 'imagem', width: 304, height: 166 }}
          >
            A clássica Marguerita: molho de tomate suculento, mussarela derretida, manjericão fresco
            e um toque de azeite. Sabor e simplicidade!
            <Button type="second-option" onClick={toggleModal}>
              Adicionar ao carrinho - R$ 60,90
            </Button>
          </Card>
        </li>
        <li>
          <Card
            title="Pizza Marguerita"
            type="second-option"
            imageProps={{
              src: '/image-pizza.png',
              alt: 'imagem da Pizza',
              width: 304,
              height: 166
            }}
          >
            A clássica Marguerita: molho de tomate suculento, mussarela derretida, manjericão fresco
            e um toque de azeite. Sabor e simplicidade!
            <Button type="second-option" onClick={toggleModal}>
              Adicionar ao carrinho - R$ 60,90
            </Button>
          </Card>
        </li>
      </ul>

      {isOpenModal && (
        <Overlay onClick={toggleModal}>
          <div className="card-edit" onClick={toggleModal}>
            <Card
              type="third-option"
              imageProps={{
                src: '/image-pizza.png',
                alt: 'imagem da Pizza',
                width: 280,
                height: 280
              }}
              title="Pizza Marguerita"
              info="Serve: de 2 a 3 pessoas"
            >
              Margherita é uma pizza clássica da culinária italiana, reconhecida por sua
              simplicidade e sabor inigualável. Ela é feita com uma base de massa fina e crocante,
              coberta com molho de tomate fresco, queijo mussarela de alta qualidade, manjericão
              fresco e azeite de oliva extra-virgem. A combinação de sabores é perfeita, com o molho
              de tomate suculento e ligeiramente ácido, o queijo derretido e cremoso e as folhas de
              manjericão frescas, que adicionam um toque de sabor herbáceo. É uma pizza simples, mas
              deliciosa, que agrada a todos os paladares e é uma ótima opção para qualquer ocasião.
              A pizza
              <Button type="third-option" onClick={toggleSidebar}>
                Adicionar ao carrinho - R$ 50,90
              </Button>
            </Card>
          </div>
        </Overlay>
      )}
      {isOpenSidebar && (
        <Overlay onClick={toggleSidebar}>
          <Sidebar />
        </Overlay>
      )}
    </Main>
  )
}
