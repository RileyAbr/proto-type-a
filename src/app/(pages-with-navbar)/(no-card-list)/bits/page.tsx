import { ArticleList } from '@/components/ArticleList/ArticleList'

export default async function Bits() {
  return (
    <>
      <h1 id="bits-heading" className="visually-hidden-accessible">
        Bits
      </h1>

      <ArticleList aria-labelledby="bits-heading"></ArticleList>
    </>
  )
}
