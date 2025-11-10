import React, { useState } from 'react';

export default function BidBoardLanding() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Email validation function
  const validateEmail = (emailInput) => {
    // Trim whitespace and lowercase
    const cleanEmail = emailInput.trim().toLowerCase();
    
    // Check if empty
    if (!cleanEmail) {
      return { valid: false, message: 'Email is required' };
    }
    
    // Basic format check - must have @ and a dot after @
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      return { valid: false, message: 'Please enter a valid email address (example@domain.com)' };
    }
    
    // Extract domain
    const parts = cleanEmail.split('@');
    if (parts.length !== 2) {
      return { valid: false, message: 'Invalid email format' };
    }
    
    const domain = parts[1];
    
    // Check for common typos
    const commonTypos = {
      'gmial.com': 'gmail.com',
      'gmaill.com': 'gmail.com',
      'gmai.com': 'gmail.com',
      'gamil.com': 'gmail.com',
      'gmali.com': 'gmail.com',
      'yahooo.com': 'yahoo.com',
      'yaho.com': 'yahoo.com',
      'yhoo.com': 'yahoo.com',
      'outloook.com': 'outlook.com',
      'outlok.com': 'outlook.com',
      'hotmial.com': 'hotmail.com',
      'hotmail.co': 'hotmail.com',
    };
    
    if (commonTypos[domain]) {
      return { 
        valid: false, 
        message: `Did you mean ${parts[0]}@${commonTypos[domain]}?` 
      };
    }
    
    // Block obviously fake/test emails
    const invalidPatterns = [
      /^test@test\./i,
      /^test@example\./i,
      /^example@example\./i,
      /^fake@fake\./i,
      /^demo@demo\./i,
      /^asdf@/i,
      /^qwerty@/i,
      /^admin@test\./i,
      /^user@test\./i,
      /@test\.test$/i,
      /@test\.com$/i,
      /@example\.com$/i,
      /@fake\.com$/i,
    ];
    
    for (let pattern of invalidPatterns) {
      if (pattern.test(cleanEmail)) {
        return { valid: false, message: 'Please use a real business email address' };
      }
    }
    
    // Check minimum length
    if (cleanEmail.length < 5) {
      return { valid: false, message: 'Email address is too short' };
    }
    
    return { valid: true, email: cleanEmail };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Clear previous error
    setErrorMessage('');
    
    if (!email) {
      setErrorMessage('Please enter your email address');
      return;
    }

    // Validate email
    const validation = validateEmail(email);
    if (!validation.valid) {
      setErrorMessage(validation.message);
      return;
    }

    setIsLoading(true);

    try {
      // FormSpree automatically sends emails to your inbox!
      const response = await fetch('https://formspree.io/f/mblqrnjl', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ 
          email: validation.email, // Use validated email
          timestamp: new Date().toISOString(),
          message: `New waitlist signup from: ${validation.email}`
        })
      });
      
      if (!response.ok) {
        throw new Error('Submission failed');
      }
      
      // Show success message
      setShowSuccess(true);
      setEmail('');
      setErrorMessage('');
      
      // Hide success message after 10 seconds
      setTimeout(() => {
        setShowSuccess(false);
      }, 10000);
      
    } catch (error) {
      setErrorMessage('Oops! Something went wrong. Please try again.');
      console.error('Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={styles.body}>
      <div style={styles.container}>
        {/* Hero Section */}
        <div style={styles.eyebrow}>For Software Companies</div>
        
        <h1 style={styles.h1}>Win More Government & Corporate Contracts</h1>
        
        <p style={styles.subtitle}>
          Stop manually searching hundreds of websites for RFPs (Request for Proposals). BidBoard automatically finds relevant software projects worth $50K-$5M+ and alerts you instantly. Save 10+ hours per week.
        </p>

        {/* Email Signup Form */}
        <form onSubmit={handleSubmit} style={styles.emailForm}>
          <input 
            type="text"
            style={styles.emailInput}
            placeholder="your@company.com" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button 
            type="submit" 
            style={{
              ...styles.ctaButton,
              ...(isLoading ? styles.ctaButtonLoading : {})
            }}
            disabled={isLoading}
          >
            <span style={{ display: isLoading ? 'none' : 'inline' }}>Join Waitlist</span>
            {isLoading && <div style={styles.spinner}></div>}
            <svg 
              style={{ 
                ...styles.arrow,
                display: isLoading ? 'none' : 'block'
              }} 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </form>

        {errorMessage && (
          <div style={styles.errorMessage}>
            <p style={styles.errorText}>❌ {errorMessage}</p>
          </div>
        )}

        {showSuccess && (
          <div style={styles.successMessage}>
            <p style={styles.successText}>🎉 You're on the list! Check your email for confirmation. Early members get 50% off for 3 months.</p>
          </div>
        )}

        {/* Social Proof */}
        <div style={styles.stats}>
          <div style={styles.statsNumber}>500+</div>
          <div style={styles.statsText}>Software companies already on the waitlist</div>
        </div>

        {/* Problem Section */}
        <div style={styles.problemSection}>
          <h2 style={styles.sectionTitle}>The Problem</h2>
          <p style={styles.problemText}>
            Government agencies and corporations post RFPs across hundreds of scattered websites. Software companies waste <strong>10-20 hours every week</strong> manually searching SAM.gov, TED, company portals, and more. By the time you find relevant opportunities, deadlines have often passed.
          </p>
        </div>

        {/* How it Works */}
        <div style={styles.howItWorksSection}>
          <h2 style={styles.sectionTitle}>How BidBoard Works</h2>
          <div style={styles.steps}>
            <div style={styles.step}>
              <div style={styles.stepNumber}>1</div>
              <h3 style={styles.stepTitle}>Set Your Profile</h3>
              <p style={styles.stepText}>Tell us your tech stack, industries, project size, and regions (2 minutes)</p>
            </div>
            <div style={styles.step}>
              <div style={styles.stepNumber}>2</div>
              <h3 style={styles.stepTitle}>We Find Matches</h3>
              <p style={styles.stepText}>Our system scans 1,000+ sources daily and matches relevant RFPs to your profile</p>
            </div>
            <div style={styles.step}>
              <div style={styles.stepNumber}>3</div>
              <h3 style={styles.stepTitle}>Get Instant Alerts</h3>
              <p style={styles.stepText}>Receive real-time notifications via email, Slack, or dashboard when opportunities match</p>
            </div>
          </div>
        </div>

        {/* Features / Benefits */}
        <div style={styles.featuresSection}>
          <h2 style={styles.sectionTitle}>Why Software Companies Choose BidBoard</h2>
          <div style={styles.features}>
            <div style={styles.feature}>
              <span style={styles.featureIcon}>⏰</span>
              <h3 style={styles.featureTitle}>Save 10+ Hours Per Week</h3>
              <p style={styles.featureText}>Stop manually searching. Our automation does the work while you focus on writing winning proposals.</p>
            </div>
            
            <div style={styles.feature}>
              <span style={styles.featureIcon}>🎯</span>
              <h3 style={styles.featureTitle}>Only Relevant Opportunities</h3>
              <p style={styles.featureText}>Smart filters remove noise. See only RFPs that match your expertise, size, and budget requirements.</p>
            </div>
            
            <div style={styles.feature}>
              <span style={styles.featureIcon}>📈</span>
              <h3 style={styles.featureTitle}>Never Miss a Deadline</h3>
              <p style={styles.featureText}>Real-time alerts mean you're the first to know. More time to prepare = better proposals = more wins.</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div style={styles.ctaSection}>
          <h2 style={styles.ctaSectionTitle}>Join 500+ Software Companies</h2>
          <p style={styles.ctaSectionText}>
            Be the first to know when BidBoard launches. Early members get 50% off for 3 months.
          </p>
          <form onSubmit={handleSubmit} style={{ ...styles.emailForm, justifyContent: 'center', marginBottom: '0' }}>
            <input 
              type="text"
              style={styles.emailInput}
              placeholder="your@company.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button 
              type="submit" 
              style={{
                ...styles.ctaButton,
                ...(isLoading ? styles.ctaButtonLoading : {})
              }}
              disabled={isLoading}
            >
              <span style={{ display: isLoading ? 'none' : 'inline' }}>Join Waitlist</span>
              {isLoading && <div style={styles.spinner}></div>}
              <svg 
                style={{ 
                  ...styles.arrow,
                  display: isLoading ? 'none' : 'block'
                }} 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </form>
        </div>

        {/* Pricing Preview */}
        <div style={styles.pricingPreview}>
          <h2 style={styles.pricingTitle}>Simple Pricing</h2>
          
          <div style={styles.pricingCards}>
            <div style={styles.pricingCard}>
              <h3 style={styles.pricingCardTitle}>Starter</h3>
              <div style={styles.priceTag}>$49<span style={styles.pricePeriod}>/mo</span></div>
              <ul style={styles.priceFeatures}>
                <li style={styles.priceFeatureItem}>✓ 1 user</li>
                <li style={styles.priceFeatureItem}>✓ Public RFP feeds</li>
                <li style={styles.priceFeatureItem}>✓ Basic filtering</li>
                <li style={styles.priceFeatureItem}>✓ Daily email alerts</li>
              </ul>
            </div>
            
            <div style={{ ...styles.pricingCard, ...styles.pricingCardFeatured }}>
              <h3 style={styles.pricingCardTitle}>Pro</h3>
              <div style={styles.priceTag}>$99<span style={styles.pricePeriod}>/mo</span></div>
              <ul style={styles.priceFeatures}>
                <li style={styles.priceFeatureItem}>✓ 10 users</li>
                <li style={styles.priceFeatureItem}>✓ AI-powered matching</li>
                <li style={styles.priceFeatureItem}>✓ Real-time alerts</li>
                <li style={styles.priceFeatureItem}>✓ Analytics & reporting</li>
              </ul>
            </div>
            
            <div style={styles.pricingCard}>
              <h3 style={styles.pricingCardTitle}>Enterprise</h3>
              <div style={styles.priceTag}>Custom</div>
              <ul style={styles.priceFeatures}>
                <li style={styles.priceFeatureItem}>✓ Unlimited users</li>
                <li style={styles.priceFeatureItem}>✓ API access</li>
                <li style={styles.priceFeatureItem}>✓ Custom integrations</li>
                <li style={styles.priceFeatureItem}>✓ Dedicated support</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={styles.footer}>
          <p>© 2025 BidBoard. All rights reserved.</p>
          <p style={{ marginTop: '10px', fontSize: '0.85rem' }}>Early access members get 50% off for the first 3 months</p>
        </div>
      </div>

      {/* Keyframe animations */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

const styles = {
  body: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Helvetica", "Arial", sans-serif',
    background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 25%, #24243e 50%, #2b1555 70%, #1a1a2e 85%, #0a0a0a 100%)',
    color: '#ffffff',
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    lineHeight: '1.6',
  },
  container: {
    maxWidth: '800px',
    width: '100%',
    animation: 'fadeIn 0.8s ease-in',
  },
  eyebrow: {
    fontSize: '0.875rem',
    letterSpacing: '0.2em',
    textTransform: 'uppercase',
    color: '#ff6b35',
    marginBottom: '20px',
    fontWeight: '600',
  },
  h1: {
    fontSize: 'clamp(2rem, 5vw, 3.5rem)',
    fontWeight: '700',
    marginBottom: '30px',
    lineHeight: '1.2',
    letterSpacing: '-0.02em',
  },
  subtitle: {
    fontSize: 'clamp(1.1rem, 2.5vw, 1.35rem)',
    color: '#b8b8b8',
    marginBottom: '50px',
    lineHeight: '1.7',
    maxWidth: '700px',
  },
  emailForm: {
    display: 'flex',
    gap: '15px',
    flexWrap: 'wrap',
    marginBottom: '30px',
  },
  emailInput: {
    flex: '1',
    minWidth: '250px',
    padding: '18px 24px',
    fontSize: '1rem',
    border: '2px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '50px',
    background: 'rgba(255, 255, 255, 0.05)',
    color: '#ffffff',
    outline: 'none',
    transition: 'all 0.3s ease',
    backdropFilter: 'blur(10px)',
  },
  ctaButton: {
    padding: '18px 40px',
    fontSize: '1rem',
    fontWeight: '600',
    background: 'linear-gradient(135deg, #ff6b35 0%, #ff4757 100%)',
    color: '#ffffff',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    boxShadow: '0 10px 30px rgba(255, 107, 53, 0.4)',
  },
  ctaButtonLoading: {
    opacity: '0.6',
    cursor: 'not-allowed',
  },
  arrow: {
    width: '20px',
    height: '20px',
    transition: 'transform 0.3s ease',
  },
  spinner: {
    width: '20px',
    height: '20px',
    border: '2px solid rgba(255, 255, 255, 0.3)',
    borderTopColor: '#fff',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
  },
  errorMessage: {
    padding: '20px',
    background: 'rgba(239, 68, 68, 0.15)',
    border: '2px solid rgba(239, 68, 68, 0.5)',
    borderRadius: '15px',
    marginTop: '20px',
    animation: 'slideIn 0.5s ease',
  },
  errorText: {
    color: '#ef4444',
    fontSize: '1rem',
    margin: '0',
    fontWeight: '500',
  },
  successMessage: {
    padding: '20px',
    background: 'rgba(16, 185, 129, 0.15)',
    border: '2px solid rgba(16, 185, 129, 0.5)',
    borderRadius: '15px',
    marginTop: '20px',
    animation: 'slideIn 0.5s ease',
  },
  successText: {
    color: '#10b981',
    fontSize: '1rem',
    margin: '0',
  },
  stats: {
    marginTop: '60px',
    textAlign: 'center',
    padding: '30px',
    background: 'rgba(255, 107, 53, 0.08)',
    borderRadius: '20px',
    border: '1px solid rgba(255, 107, 53, 0.3)',
  },
  statsNumber: {
    fontSize: '3rem',
    fontWeight: '700',
    color: '#ff6b35',
    marginBottom: '10px',
  },
  statsText: {
    fontSize: '1.1rem',
    color: '#b8b8b8',
  },
  problemSection: {
    marginTop: '80px',
    padding: '40px',
    background: 'rgba(239, 68, 68, 0.05)',
    borderRadius: '20px',
    border: '1px solid rgba(239, 68, 68, 0.2)',
  },
  sectionTitle: {
    fontSize: '2rem',
    fontWeight: '700',
    marginBottom: '20px',
    textAlign: 'center',
  },
  problemText: {
    fontSize: '1.1rem',
    lineHeight: '1.8',
    color: '#d1d5db',
    textAlign: 'center',
    maxWidth: '700px',
    margin: '0 auto',
  },
  howItWorksSection: {
    marginTop: '80px',
  },
  steps: {
    marginTop: '40px',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '30px',
  },
  step: {
    textAlign: 'center',
    padding: '30px 20px',
  },
  stepNumber: {
    width: '60px',
    height: '60px',
    margin: '0 auto 20px',
    background: 'linear-gradient(135deg, #ff6b35 0%, #ff4757 100%)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#fff',
  },
  stepTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    marginBottom: '10px',
    color: '#fff',
  },
  stepText: {
    fontSize: '0.95rem',
    color: '#b8b8b8',
    lineHeight: '1.6',
  },
  featuresSection: {
    marginTop: '80px',
  },
  features: {
    marginTop: '40px',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '30px',
  },
  ctaSection: {
    marginTop: '100px',
    padding: '60px 40px',
    background: 'linear-gradient(135deg, rgba(255, 107, 53, 0.1) 0%, rgba(255, 71, 87, 0.1) 100%)',
    borderRadius: '30px',
    border: '2px solid rgba(255, 107, 53, 0.3)',
    textAlign: 'center',
  },
  ctaSectionTitle: {
    fontSize: '2.5rem',
    fontWeight: '700',
    marginBottom: '20px',
    color: '#fff',
  },
  ctaSectionText: {
    fontSize: '1.2rem',
    color: '#d1d5db',
    marginBottom: '40px',
    maxWidth: '600px',
    margin: '0 auto 40px',
  },
  feature: {
    padding: '30px',
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '20px',
    transition: 'all 0.3s ease',
    backdropFilter: 'blur(10px)',
  },
  featureIcon: {
    fontSize: '2.5rem',
    marginBottom: '15px',
    display: 'block',
  },
  featureTitle: {
    fontSize: '1.25rem',
    marginBottom: '10px',
    color: '#fff',
  },
  featureText: {
    fontSize: '0.95rem',
    color: '#b8b8b8',
    lineHeight: '1.6',
    margin: '0',
  },
  pricingPreview: {
    marginTop: '80px',
    textAlign: 'center',
  },
  pricingTitle: {
    fontSize: '2.5rem',
    marginBottom: '50px',
  },
  pricingCards: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '25px',
  },
  pricingCard: {
    padding: '40px 30px',
    background: 'rgba(255, 255, 255, 0.03)',
    border: '2px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '20px',
    transition: 'all 0.3s ease',
  },
  pricingCardFeatured: {
    background: 'rgba(255, 107, 53, 0.12)',
    borderColor: '#ff6b35',
  },
  pricingCardTitle: {
    fontSize: '1.5rem',
    marginBottom: '10px',
  },
  priceTag: {
    fontSize: '2.5rem',
    fontWeight: '700',
    color: '#ff6b35',
    margin: '20px 0',
  },
  pricePeriod: {
    fontSize: '1rem',
    color: '#888',
  },
  priceFeatures: {
    listStyle: 'none',
    marginTop: '25px',
    textAlign: 'left',
    padding: '0',
  },
  priceFeatureItem: {
    padding: '10px 0',
    color: '#b8b8b8',
    fontSize: '0.95rem',
  },
  footer: {
    marginTop: '100px',
    textAlign: 'center',
    color: '#666',
    fontSize: '0.9rem',
  },
};

