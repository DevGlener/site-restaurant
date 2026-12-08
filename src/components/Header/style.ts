import { color, fonts } from '@/styles/Rules'
import styled from 'styled-components'

export const Container = styled.main`
  background-image: url(/fundo.svg);
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  height: 384px;
  padding: 64px 0 40px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;

  h1 {
    color: ${color.highlightText};
    font-family: ${fonts.main};
    font-size: 36px;
    font-weight: 900;
    text-align: center;
  }

  img {
    margin-bottom: 138px;
  }
`
