import React from 'react'
import Profile from './Profile'

const ParentComponent = ({personer ,green}) => {
  return (
    <ul>
      {personer.map(person => <Profile  data={person} green={green}/>)}
    </ul>
  )
}

export default ParentComponent
