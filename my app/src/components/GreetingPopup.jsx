import React, { useState, useEffect } from 'react';

const GreetingPopup = ({ theme, dm, page }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [message, setMessage] = useState({ title: '', subtitle: '' });

  // Re-run this effect every time the 'page' variable changes!
  useEffect(() => {
    // Hide it instantly jumping from page to page
    setIsVisible(false);
    setIsClosing(false);
    
    // Calculate the time layout
    const hour = new Date().getHours();
    let timeGreeting = "Good Morning ☀️";
    if (hour >= 12 && hour < 18) timeGreeting = "Good Afternoon 🌤️";
    if (hour >= 18) timeGreeting = "Good Evening 🌙";

    // Set custom messages based on the active screen
    let title = timeGreeting;
    let subtitle = "Welcome to the Portfolio 👋";

    switch (page) {
      case "landing":
        title = timeGreeting;
        subtitle = "Select a tool from your toolkit 🚀";
        break;
      case "home":
        title = "Counter App ⏱️";
        subtitle = "Time to click those buttons!";
        break;
      case "about":
        title = "About Portfolio 💡";
        subtitle = "Discover how this app was built.";
        break;
      case "register":
        title = "Join Us! 📝";
        subtitle = "Secure your Portfolio account.";
        break;
      case "toggle":
        title = "Toggle Switch ⏯️";
        subtitle = "Try out the interactive demo.";
        break;
      case "palindrome":
        title = "Palindrome Checker ⚖️";
        subtitle = "Racecar spelled backwards is...";
        break;
      case "prime":
        title = "Prime Calculator 🔢";
        subtitle = "Let's crunch some numbers!";
        break;
      default:
        title = timeGreeting;
        subtitle = "Enjoy exploring!";
        break;
    }

    setMessage({ title, subtitle });

    // Show popup after a small half-second delay when arriving at the new page
    const showTimer = setTimeout(() => {
      setIsVisible(true);
    }, 500);

    return () => clearTimeout(showTimer);
  }, [page]); // This tells React to listen for 'page' changes!

  // Auto-hide logic
  useEffect(() => {
    if (isVisible) {
      // Auto hide after 4.5 seconds
      const hideTimer = setTimeout(() => {
        handleClose();
      }, 4500);
      return () => clearTimeout(hideTimer);
    }
  }, [isVisible]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsVisible(false);
      setIsClosing(false);
    }, 400); // Matches CSS animation duration
  };

  if (!isVisible && !isClosing) return null;

  return (
    <>
      <style>
        {`
          @keyframes slideInRight {
            0% { transform: translateX(120%); opacity: 0; }
            100% { transform: translateX(0); opacity: 1; }
          }
          @keyframes slideOutRight {
            0% { transform: translateX(0); opacity: 1; }
            100% { transform: translateX(120%); opacity: 0; }
          }
        `}
      </style>
      <div style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 1000,
        background: dm ? 'rgba(20, 20, 20, 0.85)' : 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: `1px solid ${theme.cardBorder}`,
        borderRadius: '16px',
        padding: '16px 20px',
        boxShadow: theme.cardShadow,
        display: 'flex',
        alignItems: 'flex-start',
        gap: '16px',
        fontFamily: "'DM Sans', sans-serif",
        animation: isClosing ? 'slideOutRight 0.4s ease forwards' : 'slideInRight 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
      }}>
        <div>
          <h4 style={{ 
            margin: '0 0 4px 0', 
            color: theme.title, 
            fontFamily: "'Outfit', sans-serif", 
            fontSize: '15px', 
            fontWeight: 700,
            letterSpacing: '0.5px',
            textTransform: 'uppercase'
          }}>
            {message.title}
          </h4>
          <p style={{ 
            margin: 0, 
            color: theme.statLabel, 
            fontSize: '13px',
            fontWeight: 400,
            letterSpacing: '0.2px'
          }}>
            {message.subtitle}
          </p>
        </div>

        <button 
          onClick={handleClose}
          style={{
            background: 'transparent',
            border: 'none',
            color: theme.statLabel,
            cursor: 'pointer',
            padding: '4px',
            margin: '-4px -8px -4px 0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '50%',
            transition: 'background 0.2s, color 0.2s',
            fontSize: '16px',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = theme.title;
            e.currentTarget.style.background = theme.statBg;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = theme.statLabel;
            e.currentTarget.style.background = 'transparent';
          }}
        >
          ✕
        </button>
      </div>
    </>
  );
};

export default GreetingPopup;
