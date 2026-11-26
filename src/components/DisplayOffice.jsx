
import React, { useState, useEffect } from 'react'
import axios from 'axios'
import LibraryHeader from './LibraryHeader'

function DisplayOffice() {

    const [offices, setOffices] = useState([])
    const [search, setSearch] = useState('')

    useEffect(() => {
        getOffices()
    }, [])

    async function getOffices() {
        let response = await axios.get(
            "http://localhost:8082/api/offices/view-offices"
        )
        setOffices(response.data)
    }

    const filteredOffices = offices.filter(office =>
        office.name.toLowerCase().includes(search.toLowerCase()) ||
        office.officeNumber.toString().includes(search)
    )

    async function deleteOffice(officeNumber) {
        try {
            await axios.delete(
                `http://localhost:8082/api/offices/delete/${officeNumber}`
            )

            setOffices(offices.filter(
                office => office.officeNumber !== officeNumber
            ))

            alert("Office deleted successfully!")
        } catch (error) {
            alert("Failed to delete office!")
        }
    }

    return (
        <div>
            <LibraryHeader />
            <h1>ALL OFFICES</h1>

            <input
                type="text"
                placeholder="Search by office name or number"
                value={search}
                onChange={e => setSearch(e.target.value)}
            />

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>Office Number</th>
                        <th>Office Name</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {filteredOffices.length === 0 ? (
                        <tr>
                            <td colSpan="3">No offices found!</td>
                        </tr>
                    ) : (
                        filteredOffices.map(office => (
                            <tr key={office.officeNumber}>
                                <td>{office.officeNumber}</td>
                                <td>{office.name}</td>
                                <td>
                                    <button onClick={() =>
                                        deleteOffice(office.officeNumber)
                                    }>
                                        Delete
                                    </button>

                                    <button>
                                        Update
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    )
}

export default DisplayOffice