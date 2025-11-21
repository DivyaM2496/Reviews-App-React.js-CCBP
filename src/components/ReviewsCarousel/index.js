import {Component} from 'react'
import './index.css'

class ReviewsCarousel extends Component {
  state = {activeReviewIndex: 0}

  onClickLeftArrow = () => {
    const {activeReviewIndex} = this.state
    if (activeReviewIndex > 0) {
      this.setState(prev => ({activeReviewIndex: prev.activeReviewIndex - 1}))
    }
  }

  onClickRightArrow = () => {
    const {activeReviewIndex} = this.state
    const {reviewsList} = this.props
    if (activeReviewIndex < reviewsList.length - 1) {
      this.setState(prev => ({activeReviewIndex: prev.activeReviewIndex + 1}))
    }
  }

  activeReview = currentReviewDetails => {
    const {imgUrl, username, companyName, description} = currentReviewDetails
    return (
      <div className='review'>
        <img src={imgUrl} alt={username} className='profile' />
        <p className='name'>{username}</p>
        <p className='company-name'>{companyName}</p>
        <p className='review-text'>{description}</p>
      </div>
    )
  }

  render() {
    const {reviewsList} = this.props
    const {activeReviewIndex} = this.state
    const currentReviewDetails = reviewsList[activeReviewIndex]
    return (
      <div className='container'>
        <h1 className='heading'>Reviews</h1>
        <div className='review-container'>
          <button
            type='button'
            data-testid='leftArrow'
            className='button'
            onClick={this.onClickLeftArrow}
          >
            <img
              src='https://assets.ccbp.in/frontend/react-js/left-arrow-img.png'
              alt='left arrow'
              className='arrow'
            />
          </button>
          {this.activeReview(currentReviewDetails)}
          <button
            type='button'
            data-testid='rightArrow'
            className='button'
            onClick={this.onClickRightArrow}
          >
            <img
              src='https://assets.ccbp.in/frontend/react-js/right-arrow-img.png'
              alt='right arrow'
              className='arrow'
            />
          </button>
        </div>
      </div>
    )
  }
}
export default ReviewsCarousel
