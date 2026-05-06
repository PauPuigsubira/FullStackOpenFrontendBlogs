import React from 'react'
import { useState } from 'react'

const Toggable = (props) => {
  const { btnLabel } = props
  const [visible, setVisible] = useState(false)

  const newChildProps = React.Children.map(props.children, (child) => {
    if (React.isValidElement(child)) {
      return React.cloneElement(child, {
        setNoVisible: () => setVisible(false)
      })
    }
    return child
  })

  return (
    <section>
      {visible && newChildProps}

      <button
        onClick={() => setVisible(!visible)}
      >
        { visible ? btnLabel.close : btnLabel.open }
      </button>
  </section>
  )
}

export default Toggable