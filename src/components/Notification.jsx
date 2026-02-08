const Notification = ({ message, styleMessage }) => {
console.log('Called Notification component with message', message)
  if (message === null) {
    return null
  }

  return (
    <div className={styleMessage}>
      <p>{message}</p>
    </div>
  )
}

export default Notification