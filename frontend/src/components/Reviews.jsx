import React, { useState } from 'react';
import { Star, ThumbsUp, ThumbsDown, Filter, ChevronDown } from 'lucide-react';

const Reviews = ({ productId, rating, reviewCount }) => {
  const [selectedRating, setSelectedRating] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [showAllReviews, setShowAllReviews] = useState(false);

  // TODO: Connect to reviews API when ready
  // Mock reviews data
  const mockReviews = [
    {
      id: 1,
      user: 'Sarah M.',
      rating: 5,
      date: '2024-01-15',
      title: 'Absolutely Divine!',
      comment: 'This fragrance is absolutely stunning! The lavender and bergamot blend perfectly, and it lasts all day. I receive compliments every time I wear it. Worth every penny!',
      helpful: 12,
      verified: true
    },
    {
      id: 2,
      user: 'Michael R.',
      rating: 4,
      date: '2024-01-10',
      title: 'Great quality, subtle scent',
      comment: 'The quality is exceptional and the packaging is luxurious. The scent is more subtle than I expected, which I actually prefer. Perfect for office wear.',
      helpful: 8,
      verified: true
    },
    {
      id: 3,
      user: 'Emily K.',
      rating: 5,
      date: '2024-01-08',
      title: 'My new signature scent',
      comment: 'I\'ve been searching for the perfect fragrance for months, and this is it! The floral notes are beautiful without being overpowering. Fast shipping too!',
      helpful: 15,
      verified: true
    },
    {
      id: 4,
      user: 'David L.',
      rating: 4,
      date: '2024-01-05',
      title: 'Elegant and sophisticated',
      comment: 'Bought this as a gift for my wife and she loves it. The scent is elegant and sophisticated, perfect for special occasions. Great longevity.',
      helpful: 6,
      verified: false
    },
    {
      id: 5,
      user: 'Jessica T.',
      rating: 5,
      date: '2024-01-02',
      title: 'Exceeds expectations',
      comment: 'The fragrance is even better than I imagined from the description. Beautiful bottle design and the scent evolution throughout the day is amazing.',
      helpful: 9,
      verified: true
    }
  ];

  const filteredReviews = selectedRating === 'all' 
    ? mockReviews 
    : mockReviews.filter(review => review.rating === parseInt(selectedRating));

  const displayedReviews = showAllReviews ? filteredReviews : filteredReviews.slice(0, 3);

  const ratingDistribution = {
    5: 65,
    4: 20,
    3: 10,
    2: 3,
    1: 2
  };

  const handleHelpful = (reviewId) => {
    // TODO: Connect to helpful vote API when ready
    console.log('Marked helpful:', reviewId);
  };

  return (
    <div className="bg-white/10 backdrop-blur-md border border-purple-400/20 rounded-2xl p-8">
      {/* Reviews Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-4">Customer Reviews</h2>
        
        {/* Overall Rating */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
          <div className="flex items-center mb-4 lg:mb-0">
            <div className="text-4xl font-bold text-white mr-4">{rating}</div>
            <div>
              <div className="flex items-center mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={20} 
                    className={`${i < Math.floor(rating) ? 'text-gold-400 fill-current' : 'text-gray-400'}`}
                  />
                ))}
              </div>
              <p className="text-purple-200">Based on {reviewCount} reviews</p>
            </div>
          </div>
          
          {/* Rating Distribution */}
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((stars) => (
              <div key={stars} className="flex items-center space-x-2">
                <span className="text-purple-200 text-sm w-8">{stars}</span>
                <Star size={14} className="text-gold-400 fill-current" />
                <div className="w-24 bg-white/10 rounded-full h-2">
                  <div 
                    className="bg-gold-400 h-2 rounded-full" 
                    style={{ width: `${ratingDistribution[stars]}%` }}
                  ></div>
                </div>
                <span className="text-purple-200 text-sm">{ratingDistribution[stars]}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Filters and Sort */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
          <div className="flex items-center space-x-2">
            <Filter size={16} className="text-purple-400" />
            <select 
              value={selectedRating}
              onChange={(e) => setSelectedRating(e.target.value)}
              className="bg-white/10 border border-purple-400/30 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-400"
            >
              <option value="all">All Ratings</option>
              <option value="5">5 Stars</option>
              <option value="4">4 Stars</option>
              <option value="3">3 Stars</option>
              <option value="2">2 Stars</option>
              <option value="1">1 Star</option>
            </select>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className="text-purple-200 text-sm">Sort by:</span>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white/10 border border-purple-400/30 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-400"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="highest">Highest Rating</option>
              <option value="lowest">Lowest Rating</option>
              <option value="helpful">Most Helpful</option>
            </select>
          </div>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-6">
        {displayedReviews.map((review) => (
          <div key={review.id} className="bg-white/5 rounded-xl p-6 border border-purple-400/10">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-gold-400 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {review.user.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h4 className="text-white font-medium">{review.user}</h4>
                    {review.verified && (
                      <span className="bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded-full">
                        Verified
                      </span>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={14} 
                          className={`${i < review.rating ? 'text-gold-400 fill-current' : 'text-gray-400'}`}
                        />
                      ))}
                    </div>
                    <span className="text-purple-300 text-sm">{review.date}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <h5 className="text-white font-medium mb-2">{review.title}</h5>
            <p className="text-purple-200 leading-relaxed mb-4">{review.comment}</p>
            
            <div className="flex items-center justify-between">
              <button 
                onClick={() => handleHelpful(review.id)}
                className="flex items-center space-x-2 text-purple-300 hover:text-white transition-colors duration-200"
              >
                <ThumbsUp size={16} />
                <span className="text-sm">Helpful ({review.helpful})</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Show More Button */}
      {filteredReviews.length > 3 && (
        <div className="text-center mt-8">
          <button 
            onClick={() => setShowAllReviews(!showAllReviews)}
            className="bg-white/10 hover:bg-white/20 border border-purple-400/30 text-white px-6 py-3 rounded-lg transition-all duration-200 flex items-center space-x-2 mx-auto"
          >
            <span>{showAllReviews ? 'Show Less' : `Show All ${filteredReviews.length} Reviews`}</span>
            <ChevronDown 
              size={16} 
              className={`transform transition-transform duration-200 ${showAllReviews ? 'rotate-180' : ''}`}
            />
          </button>
        </div>
      )}

      {/* Write Review CTA */}
      <div className="mt-8 pt-8 border-t border-purple-400/20 text-center">
        <h3 className="text-white font-semibold mb-2">Share Your Experience</h3>
        <p className="text-purple-200 mb-4">Help others by writing a review about this product</p>
        <button className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-medium px-6 py-3 rounded-lg transition-all duration-200 transform hover:scale-105">
          Write a Review
        </button>
      </div>
    </div>
  );
};

export default Reviews;