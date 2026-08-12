function DateComponent({ datetime }: { datetime: string | Date }) {
  return (
    <time
      dateTime={new Date(datetime).toISOString().split('T')[0]}
      className="datetime"
    >
      {new Date(datetime).toISOString().split('T')[0]}
    </time>
  )
}

export { DateComponent }
