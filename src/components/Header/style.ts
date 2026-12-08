import { color, fonts } from '@/styles/Rules'
import styled from 'styled-components'

export const HomeHeader = styled.header`
  background-color: ${color.lightPink};
  padding: 40px 0;
  text-align: center;
  font-weight: black;
  color: ${color.red};
  font-family: ${fonts.main};

  .container {
    max-width: 1024px;
    width: 100%;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 138px;
  }
`
export const ProfileHeader = styled.header`
  background-color: ${color.lightPink};
  display: block;

  .container {
    max-width: 1024px;
    width: 100%;
    margin: 0 auto;
    padding: 40px 0;
    display: flex;
    align-items: center;
    justify-content: space-between;

    font-weight: 900;
    color: ${color.red};
    font-family: ${fonts.main};
  }

  .capa {
    background-image: url('/image-capa.png');
    background-repeat: no-repeat;
    background-size: cover;
    background-position: center;
    width: 100%;
    height: 280px;
    position: relative;

    &::after {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;

      background-color: rgba(0, 0, 0, 0.5);

      z-index: 1;
    }

    .names {
      max-width: 1024px;
      width: 100%;
      height: 100%;
      margin: 0 auto;
      padding: 24px 0 32px 0;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      position: relative;
      z-index: 2;
      color: ${color.white};
      font-family: ${fonts.main};
      font-size: 32px;
      font-weight: 900;

      span {
        font-weight: 100;
        font-size: 32px;
        color: ${color.white};
        font-family: ${fonts.main};
      }
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: 900;
    }
  }
`
