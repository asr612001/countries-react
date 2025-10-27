import React,{useContext} from 'react'
import UserContext from '../context/userContext'
export default function profile() {
    const{user}= useContext(UserContext)

if(!user) return  <div>plaease login</div>
 
return<div>Welcome{user.username}</div> 

}
  return (
    <div>profile</div>
  )

