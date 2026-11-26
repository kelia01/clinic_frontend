import React, {useState} from 'react'
import LibraryButton from './LibraryButton'
import { useNavigate } from 'react-router'

function LibraryLogin() {

    const [userName, setUserName] = useState("")
    const [password, setPassword] = useState("")
    const [email, setEmail] = useState("")
    const [studentId, setStudentId] = useState("")

    const [hasAccount, setHasAccount] = useState(true)
    const navigate = useNavigate()


    function navigateLoginAndSignUp(){
        setHasAccount(!hasAccount) 
    }

    function loginCheck(){
      if(userName === 'admin' && password === '12345'){
        navigate("/main");
      } else {
        alert("Invalid user name or password")
      }
    }
  return (
    <>
    { hasAccount ? (
    <div style={{border:"3px solid darkBlue"}}>
      <div>
        <h1>Sign In</h1>
      </div>
      <label>UserName:</label><input type="text" placeholder='enter ur username'
      onChange={e => setUserName(e.target.value)}/>
      <label>Password:</label><input type="password" 
      onChange={e => setPassword(e.target.value)}/>

      <div>
        <LibraryButton buttonLabel="LOGIN" buttonAction={loginCheck}/>
      </div>
      <LibraryButton buttonAction={navigateLoginAndSignUp} buttonLabel="Don't have an account?"/>
    </div>

    ) : (
    <div style={{border:"3px solid darkBlue", marginTop:"10px"}}>
      <div>
        <h1>Sign Up</h1>
      </div>
      <label>Email:</label><input type="text" placeholder='enter ur email'
      onChange={e => setEmail(e.target.value)}/><br />
      <label>StudentId:</label><input type="text" placeholder='enter ur id'
      onChange={e => setStudentId(e.target.value)}/>
      <label>Password:</label><input type="password" 
      onChange={e => setPassword(e.target.value)}/>

      <div>
        <LibraryButton buttonLabel="LOGIN" buttonAction={loginCheck}/>
      </div>
      <LibraryButton buttonAction={navigateLoginAndSignUp} buttonLabel="Already have an account?"/>
    </div>
    )}
    </>
    
  )
}

export default LibraryLogin
