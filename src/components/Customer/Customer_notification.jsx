import React from 'react'
import './Customer_notification.css'

function Customer_notification() {
  return (
    <div className='notification_main'>
      <div className="alert alert-dark">
        <p className='reservation'>Your reservation was successfull, Your Table no is : 1 </p>
      </div>

      <div className="alert alert-red">
        <p className='reservation'>Your reservation was not successfull</p>
      </div>
    </div>
  )
}

export default Customer_notification
