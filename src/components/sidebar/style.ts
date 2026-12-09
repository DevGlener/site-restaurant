// Sidebar/style.ts
import { color, fonts } from '@/styles/Rules'
import styled from 'styled-components'

export const Container = styled.aside`
  padding: 32px 8px;
  position: fixed;
  top: 0;
  right: 0;
  width: 360px;
  height: 100vh;
  background: ${color.red};
  z-index: 9999;
  overflow: hidden;

  .purchase-amounts {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 40px;
    font-family: ${fonts.main};
    color: ${color.white};
    font-size: 14px;
    font-weight: bold;
  }
`

export const ListaScroll = styled.div`
  max-height: 80vh;
  scrollbar-width: none;
  overflow-y: auto;
  overflow-x: hidden;
`

export const CardEdited = styled.div`
  position: relative;
  width: 100%;
  padding: 8px;
  background-color: ${color.lightPink};
  font-family: ${fonts.main};
  color: ${color.red};
  display: flex;
  gap: 8px;
  margin-bottom: 16px;

  .infos-card {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  h1 {
    font-size: 18px;
    font-weight: 900;
  }

  h2 {
    font-size: 14px;
    font-weight: 300;
  }

  img {
    object-fit: cover;
  }

  a {
    position: absolute;
    bottom: 8px;
    right: 8px;
  }
`
