import { useState } from 'react'

const Toggable = (props) => {
  const { btnLabel } = props
  const [visible, setVisible] = useState(false)

  return (
    <section>
      {visible && props.children}

      <button
        onClick={() => setVisible(!visible)}
      >
        { visible ? btnLabel.close : btnLabel.open }
      </button>
  </section>
  )
}

export default Toggable