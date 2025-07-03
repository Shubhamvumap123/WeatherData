import React from 'react'

const SearchHistory = ({history, onSelectCity}) => {
  return (
    <div>
      <h2>Search History</h2>
      <ul>
        {history.map((item, index) => (
          <button key={index} onClick={() => onSelectCity(item)}>
            {item}
          </button>
        ))}
      </ul>
    </div>
  )
}

export default SearchHistory
