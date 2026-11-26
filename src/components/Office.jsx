import React, { useState } from 'react'
import axios from 'axios'
import LibraryButton from './LibraryButton'

function Office() {

    const [officeName, setOfficeName] = useState("")
    const [officeNmbr, setOfficeNmbr] = useState("")

    async function saveOffice(){
        const response = await axios.post("http://localhost:8082/api/offices/save", {
            name: officeName,
            officeNumber: officeNmbr
        })
        if(response.status == 200){
            alert("save successfully")
        } else{
            alert("office is not saved")
        }
    }

    async function deleteOffice(){
        const response = await axios.delete(`http://localhost:8082/api/offices/delete-office/${officeNmbr}`)

        if (response.status == 404){
            alert("office not found")
        } else {
            alert("office deleted successfully")
        }
    }

  return (
    <div>
      <h1>SAVE OFFICE</h1>
      <label>OFFICE NAME </label><input type="text"
      onChange={e=>setOfficeName(e.target.value)}/><br />
      <label>OFFICE NUMBER </label><input type="text"
      onChange={e=>setOfficeNmbr(e.target.value)}/><br />
      <LibraryButton buttonAction={saveOffice} buttonLabel="SAVE"/>

      <h2>DELETE</h2>
      <input type="" placeholder='Office Number' onChange={e=>setOfficeNmbr(e.target.value)}/>
      <LibraryButton buttonAction={deleteOffice} buttonLabel="DELETE"/>
    </div>
  )
}

export default Office
