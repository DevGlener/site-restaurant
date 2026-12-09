import Image from 'next/image'
import { Container, CardEdited, ListaScroll } from './style'
import { FaRegTrashAlt } from 'react-icons/fa'

export default function Sidebar() {
  return (
    <Container>
      <ListaScroll>
        <CardEdited>
          <Image src="/image-pizza.png" alt="imagem da pizza" width={80} height={80} />
          <div className="infos-card">
            <h1>Pizza Margarita</h1>
            <h2>R$60,00</h2>
          </div>
          <a>
            <FaRegTrashAlt color="#E66767" size={12} />
          </a>
        </CardEdited>
        <CardEdited>
          <Image src="/image-pizza.png" alt="imagem da pizza" width={80} height={80} />
          <div className="infos-card">
            <h1>Pizza Margarita</h1>
            <h2>R$60,00</h2>
          </div>
          <a>
            <FaRegTrashAlt color="#E66767" size={12} />
          </a>
        </CardEdited>
        <CardEdited>
          <Image src="/image-pizza.png" alt="imagem da pizza" width={80} height={80} />
          <div className="infos-card">
            <h1>Pizza Margarita</h1>
            <h2>R$60,00</h2>
          </div>
          <a>
            <FaRegTrashAlt color="#E66767" size={12} />
          </a>
        </CardEdited>
        <CardEdited>
          <Image src="/image-pizza.png" alt="imagem da pizza" width={80} height={80} />
          <div className="infos-card">
            <h1>Pizza Margarita</h1>
            <h2>R$60,00</h2>
          </div>
          <a>
            <FaRegTrashAlt color="#E66767" size={12} />
          </a>
        </CardEdited>
        <CardEdited>
          <Image src="/image-pizza.png" alt="imagem da pizza" width={80} height={80} />
          <div className="infos-card">
            <h1>Pizza Margarita</h1>
            <h2>R$60,00</h2>
          </div>
          <a>
            <FaRegTrashAlt color="#E66767" size={12} />
          </a>
        </CardEdited>
        <CardEdited>
          <Image src="/image-pizza.png" alt="imagem da pizza" width={80} height={80} />
          <div className="infos-card">
            <h1>Pizza Margarita</h1>
            <h2>R$60,00</h2>
          </div>
          <a>
            <FaRegTrashAlt color="#E66767" size={12} />
          </a>
        </CardEdited>
        <CardEdited>
          <Image src="/image-pizza.png" alt="imagem da pizza" width={80} height={80} />
          <div className="infos-card">
            <h1>Pizza Margarita</h1>
            <h2>R$60,00</h2>
          </div>
          <a>
            <FaRegTrashAlt color="#E66767" size={12} />
          </a>
        </CardEdited>
        <CardEdited>
          <Image src="/image-pizza.png" alt="imagem da pizza" width={80} height={80} />
          <div className="infos-card">
            <h1>Pizza Margarita</h1>
            <h2>R$60,00</h2>
          </div>
          <a>
            <FaRegTrashAlt color="#E66767" size={12} />
          </a>
        </CardEdited>
      </ListaScroll>
      <div className="purchase-amounts">
        <h2>Valor Total</h2>
        <h2>
          <span>R$ 182,70</span>
        </h2>
      </div>
    </Container>
  )
}
