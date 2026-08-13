import { BackgroundTriangleEdge } from '@/components/BackgroundTriangleEdge'

function TileBackground() {
  return (
    <>
      <div className="site-background">
        <div className="site-background-tiles-pattern" />

        <BackgroundTriangleEdge />

        {/* <BackgroundCornerTriangles/> */}
      </div>
    </>
  )
}

export { TileBackground }
