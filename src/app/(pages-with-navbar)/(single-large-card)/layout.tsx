import { Tilt } from '@/components/Tilt/Tilt'
import './single-large-card.css'

export default function SingleLargeCardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <Tilt>
      <div className="card-single-wrapper">
        <div className="card-single card-double-border">
          <div className=" card-double-border-content card-single-scrollbar-wrapper">
            <article className="card-single-article">
              <div className="card-single-reading-column">{children}</div>
            </article>
          </div>
        </div>
      </div>
    </Tilt>
  )
}
