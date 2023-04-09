
import React, { useState, forwardRef, useImperativeHandle } from 'react'
import { Toast } from 'react-bootstrap'
const ToastComponent = forwardRef((props, ref) => {
    useImperativeHandle(ref, () => ({
       showToast: (m, h) => {
            setMessage(m)
            setHeader(h)
            setToast(true)
       }
    }))

  const [showToast, setToast] = useState(false)
  const [message, setMessage] = useState('')
  const [header, setHeader] = useState('')
  return (
    <div>
      <Toast
        onClose={() => setToast(false)}
        autohide
        show={showToast}
        delay={2200}
      >
        <Toast.Header>
          <strong className="mr-auto">{header}</strong>
        </Toast.Header>
        <Toast.Body>{message}</Toast.Body>
      </Toast>
    </div>
  )
})
export default ToastComponent