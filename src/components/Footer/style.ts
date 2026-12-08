import { color, fonts } from '@/styles/Rules'
import styled from 'styled-components'

export const Container = styled.footer`
  background-color: ${color.accentColor};
  height: 298px;
  padding: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  text-align: center;

  p {
    color: ${color.highlightText};
    font-family: ${fonts.main};
    font-size: 10px;
  }

  > div {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 32px;
  }

  span {
    background-color: ${color.highlightText};
    padding: 10px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .icons {
    display: flex;
    align-items: center;
    gap: 8px;
  }
`
