// export const StyledSection = styled.section({
//   maxWidth: 1200,
//   marginInline: 'auto',
//   paddingInline: 5,
// })

export const StyledSection = ({ children }: { children: React.ReactNode }) => {
  return <section>{children}</section>
}
