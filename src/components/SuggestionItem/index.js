// Write your code here
import './index.css'

const SuggestionItem = props => {
  const {suggestionItem, updateSearchInput} = props
  const {suggestion} = suggestionItem
  const onClickArrow = () => {
    updateSearchInput(suggestion)
  }
  return (
    <li className="listContainer">
      <p> {suggestion}</p>
      <button type="button" onClick={onClickArrow} className="arrow-btn">
        <img
          src="https://assets.ccbp.in/frontend/react-js/diagonal-arrow-left-up.png"
          alt="arrow"
          className="arrow"
        />
      </button>
    </li>
  )
}

export default SuggestionItem
