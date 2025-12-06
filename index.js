const Notification = props => {
  const {image, className, message} = props
  return (
    <li className={`${className}`}>
      <img className='image' src={`${image}`} />
      <p>{message}</p>
    </li>
  )
}

const element = (
  <div className='main-container'>
    <h1 className='main-heading'>Notifications</h1>
    <ul>
      <Notification
        image='https://assets.ccbp.in/frontend/react-js/primary-icon-img.png'
        message='Information Message'
        className='box1'
      />
      <Notification
        image='https://assets.ccbp.in/frontend/react-js/success-icon-img.png'
        message='Success Message'
        className='box2'
      />
      <Notification
        image='https://assets.ccbp.in/frontend/react-js/warning-icon-img.png'
        message='Warning Message'
        className='box3'
      />
      <Notification
        image='https://assets.ccbp.in/frontend/react-js/danger-icon-img.png'
        message='Error Message'
        className='box4'
      />
    </ul>
  </div>
)

ReactDOM.render(element, document.getElementById('root'))
