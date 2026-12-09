// Sidebar/style.ts
import { color } from '@/styles/Rules'
import styled from 'styled-components'

export const Container = styled.aside`
  position: fixed;
  top: 0;
  right: 0;
  width: 360px;
  height: 100vh;
  background: ${color.red};
  z-index: 9999;
`
