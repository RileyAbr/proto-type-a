import { Head, Html, Main, NextScript } from 'next/document'

// const Body = styled.body({
//   fontFamily: bodyFontFamily,
//   background: '#fffdff',
//   backgroundImage:
//     'linear-gradient(90deg, rgba(255,253,255,0) 0%, rgba(255,255,255,0.6979166666666667) 10%, rgba(255,255,255,1) 30%, rgba(255,253,255,1) 70%, rgba(255,255,255,0.7) 90%, rgba(255,255,255,0) 100%), url(/images/tritexture.png)',
// })

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link
          href="https://fonts.googleapis.com/css?family=Dosis:300,400,500|Titillium+Web:300,400,400i,700&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
