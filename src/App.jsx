import { useState } from 'react'
import './App.css'

function App() {
  const [originalPrice, setOriginalPrice] = useState('')
  const [discountPercent, setDiscountPercent] = useState('')
  const [results, setResults] = useState({
    discountAmount: 0,
    finalPrice: 0,
    savings: 0
  })
  const [showResults, setShowResults] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount)
  }

  // Calculate discount
  const calculateDiscount = () => {
    const price = parseFloat(originalPrice)
    const percent = parseFloat(discountPercent)

    // Validate inputs
    if (isNaN(price) || isNaN(percent) || originalPrice.trim() === '' || discountPercent.trim() === '') {
      setError('Please enter valid numbers for both fields.')
      return false
    }

    if (price < 0) {
      setError('Original price cannot be negative.')
      return false
    }

    if (percent < 0 || percent > 100) {
      setError('Discount percentage must be between 0 and 100.')
      return false
    }

    // Calculate discount amount and final price
    const discountAmount = (price * percent) / 100
    const finalPrice = price - discountAmount

    // Update results
    setResults({
      discountAmount,
      finalPrice,
      savings: discountAmount
    })

    setShowResults(true)
    setSuccess('✅ Discount calculated successfully!')
    setError('')

    // Remove success message after 3 seconds
    setTimeout(() => {
      setSuccess('')
    }, 3000)

    return true
  }

  // Handle calculation with loading state
  const handleCalculation = () => {
    if (isLoading) return
    
    setIsLoading(true)
    setError('')
    setSuccess('')
    
    setTimeout(() => {
      try {
        calculateDiscount()
      } catch (err) {
        setError('An unexpected error occurred. Please try again.')
      } finally {
        setIsLoading(false)
      }
    }, 500)
  }

  // Reset calculator
  const resetCalculator = () => {
    setOriginalPrice('')
    setDiscountPercent('')
    setShowResults(false)
    setError('')
    setSuccess('')
    setResults({
      discountAmount: 0,
      finalPrice: 0,
      savings: 0
    })
  }

  // Handle Enter key
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !isLoading) {
      handleCalculation()
    }
  }

  // Format input on blur
  const handlePriceBlur = () => {
    if (originalPrice && !isNaN(originalPrice) && originalPrice !== '') {
      setOriginalPrice(parseFloat(originalPrice).toFixed(2))
    }
  }

  return (
    <div className="container">
      <div className="calculator-card">
        <div className="header">
          <div className="piggy-bank-container">
            <div className="piggy-bank">
              <div className="pig-emoji">🐷</div>
              <div className="money-coins">
                <div className="coin coin1">$</div>
                <div className="coin coin2">$</div>
                <div className="coin coin3">$</div>
              </div>
              <div className="sparkles">
                <div className="sparkle sparkle1">✨</div>
                <div className="sparkle sparkle2">✨</div>
                <div className="sparkle sparkle3">✨</div>
              </div>
            </div>
          </div>
          <h1>Discount Calculator</h1>
          <p>Calculate your savings while shopping</p>
        </div>
        
        <div className="form-group">
          <label htmlFor="originalPrice">Original Price ($)</label>
          <input 
            type="number" 
            id="originalPrice" 
            placeholder="Enter original price" 
            step="0.01" 
            min="0"
            value={originalPrice}
            onChange={(e) => setOriginalPrice(e.target.value)}
            onKeyPress={handleKeyPress}
            onBlur={handlePriceBlur}
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="discountPercent">Discount Percentage (%)</label>
          <input 
            type="number" 
            id="discountPercent" 
            placeholder="Enter discount percentage" 
            step="0.01" 
            min="0" 
            max="100"
            value={discountPercent}
            onChange={(e) => setDiscountPercent(e.target.value)}
            onKeyPress={handleKeyPress}
          />
        </div>
        
        <div className="button-group">
          <button 
            className={`calculate-btn ${isLoading ? 'loading' : ''}`}
            onClick={handleCalculation}
            disabled={isLoading}
          >
            <span>{isLoading ? 'Calculating...' : 'Calculate Discount'}</span>
            <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 12l2 2 4-4"/>
              <circle cx="12" cy="12" r="10"/>
            </svg>
          </button>
          <button className="reset-btn" onClick={resetCalculator}>
            <span>Reset</span>
            <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
              <path d="M3 3v5h5"/>
            </svg>
          </button>
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {success && (
          <div className="success-message">
            {success}
          </div>
        )}
        
        {showResults && (
          <div className="results show">
            <div className="result-item">
              <span className="result-label">Discount Amount:</span>
              <span className="result-value">{formatCurrency(results.discountAmount)}</span>
            </div>
            <div className="result-item">
              <span className="result-label">Final Price:</span>
              <span className="result-value">{formatCurrency(results.finalPrice)}</span>
            </div>
            <div className="result-item savings">
              <span className="result-label">You Save:</span>
              <span className="result-value">{formatCurrency(results.savings)}</span>
            </div>
          </div>
        )}
        
        <div className="tips">
          <h3>💡 Shopping Tips</h3>
          <ul>
            <li>Check a few stores and apps before you buy</li>
            <li>Always Google for promo codes before checkout</li>
            <li>If you love something, grab multiples when it's on sale!</li>
          </ul>
        </div>
      </div>
      
      <div className="footer">
        <p>Made with 💕 for smart shoppers</p>
      </div>
    </div>
  )
}

export default App
