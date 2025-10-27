import React  from "react"
import UserContext from "./userContext"
import { useState } from "react"

const UserContextProvider = ({children}) => {
    const [User,setUser] = useState(null)
    return(

        <UserContextProvider>
        {children}
        </UserContextProvider>
    )
}


export default UserContextProvider


