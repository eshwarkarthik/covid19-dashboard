import {Link} from 'react-router-dom'
import {BiChevronRightSquare} from 'react-icons/bi'
import './index.css'

const SearchResult = props => {
  const {statename, statecode} = props

  return (
    <Link to={`/state/${statecode}`} className="search-link">
      <li className="search-item">
        <p className="state-name">{statename}</p>
        <p className="state-code">{statecode}</p>
        <BiChevronRightSquare />
      </li>
    </Link>
  )
}

export default SearchResult
