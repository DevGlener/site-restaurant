import { color, fonts } from '@/styles/Rules'
import styled from 'styled-components'

export const FirstOption = styled.div`
  background-color: ${color.white};
  border: 1px solid ${color.red};
  width: 472px;
  display: block;

  img {
    display: block;
    width: 100%;
    height: auto;
  }

  .description {
    margin: 16px 0;
    color: ${color.red};
    font-family: ${fonts.main};
    font-size: 14px;
    font-weight: 400;
  }
`
export const Information = styled.div`
  width: 100%;

  color: ${color.red};
  font-family: ${fonts.main};
  font-size: 18px;
  font-weight: bold;
  padding: 8px;

  .information {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .classification {
    display: flex;
    align-items: center;
    gap: 8px;
  }
`
export const SecondOption = styled.div`
  width: 320px;
  padding: 8px;
  background-color: ${color.red};

  h2 {
    color: ${color.white};
    margin-top: 8px;
    color: ${color.white};
    font-size: 16px;
    font-weight: 900;
    font-family: ${fonts.main};
  }

  .description {
    font-family: ${fonts.main};
    color: ${color.white};
    margin-top: 8px;
    font-size: 14px;
    line-height: 22px;
  }

  img {
    display: block;
    width: 100%;
    height: 168px;
  }
`
export const ThirdOption = styled.div`
  width: 1024px;
  padding: 32px;
  display: flex;
  gap: 24px;
  background-color: ${color.red};
  color: ${color.white};
  font-family: ${fonts.main};

  .content {
    display: flex;
    flex-direction: column;
  }

  .description {
    margin: 16px 0;
    font-weight: 400;
  }

  img {
    width: 280px;
    height: 280px;
    object-fit: cover;
  }
`
