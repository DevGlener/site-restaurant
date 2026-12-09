import { ThirdOption } from '@/components/Button/style'
import styled from 'styled-components'

export const Main = styled.div`
  ul {
    display: grid;
    gap: 32px;
    margin: 80px 0 120px 0;
    grid-template-columns: repeat(3, 1fr);
  }
`
export const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.8);
  z-index: 2;

  display: flex;
  align-items: center;
  justify-content: center;

  .card-edit {
    position: fixed;
  }

  ${ThirdOption} {
    position: absolute;
    bottom: 60px;
    left: 336px;
  }
`
