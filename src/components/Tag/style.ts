import { color, fonts } from '@/styles/Rules'
import styled from 'styled-components'

export const Container = styled.div`
  padding: 6px 4px;
  color: ${color.white};
  background-color: ${color.red};
  font-family: ${fonts.main};
  font-weight: bold;
  font-size: 12px;
  display: inline-block;
`
