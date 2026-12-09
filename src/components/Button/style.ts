import { color, fonts } from '@/styles/Rules'
import styled from 'styled-components'

export const FirstOption = styled.button`
  background-color: ${color.red};
  padding: 4px 6px;
  color: ${color.white};
  font-weight: bold;
  font-family: ${fonts.main};
  display: inline-block;
  cursor: pointer;
  border: none;
`
export const SecondOption = styled.button`
  background-color: ${color.lightPink};
  text-decoration: none;
  padding: 4px 0;
  color: ${color.red};
  font-weight: bold;
  font-family: ${fonts.main};
  cursor: pointer;
  border: none;
  width: 100%;
  margin-top: 8px;
`
export const ThirdOption = styled.button`
  background-color: ${color.lightPink};
  padding: 4px 8px;
  color: ${color.red};
  font-weight: bold;
  font-family: ${fonts.main};
  cursor: pointer;
  border: none;
  margin-top: 8px;
  display: inline-block;
`
