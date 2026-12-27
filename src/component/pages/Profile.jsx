import React from 'react'
import Editprofile from './Editprofile'
import { useSelector } from 'react-redux'

const Profile = () => {

  //get User from redux Store and send date for edited profile because user can see previous filled values
  const user = useSelector((store)=>store.user)
  return  user && (
    <div>
      <Editprofile user={user}/>
    </div>
  )
}

export default Profile
