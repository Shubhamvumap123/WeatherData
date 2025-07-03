import React from 'react'

const SearchBar = ({city ,setCity,handleSearch}) => {
  return (
    <div>
      <input type="text" placeholder="Search for a city..." value={city} onChange={(e) => setCity(e.target.value)} />
      <button onClick={handleSearch}>Search</button>
    </div>
  )
}


export default SearchBar
