import { FirstOption } from '@/components/Card/style'
import styled from 'styled-components'

export const Container = styled.main`
  ${FirstOption} {
    position: relative;

    .tags {
      display: flex;
      gap: 8px;
      align-items: center;
      position: absolute;
      top: 8px;
      right: 8px;
    }
  }

  ul {
    display: grid;
    gap: 48px 80px;
    margin: 80px 0 120px 0;
    grid-template-columns: repeat(2, 1fr);
  }
`
