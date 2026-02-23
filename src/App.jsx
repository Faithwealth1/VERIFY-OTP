import { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  const [otp, setOtp] = useState('');
  const [timer, setTimer] = useState(120); // 2:00 in seconds
  const [canResend, setCanResend] = useState(false);

  const inputRef = useRef(null);

  // Auto-focus input + timer countdown
  useEffect(() => {
    inputRef.current?.focus();

    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  const handleChange = (value) => {
    const sanitized = value.replace(/[^a-zA-Z0-9]/g, '');
    setOtp(sanitized);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!otp) {
      alert('Please enter your code');
      return;
    }

    // ────────────────────────────────────────────────
    //   Here you would normally call your backend API
    // ────────────────────────────────────────────────
    console.log('Verifying code:', otp);

    // For demo: pretend success after 1.5s
    setTimeout(() => {
      alert('Verification successful! (demo)');
      // In real app → window.location = '/dashboard' or similar
    }, 1500);
  };

  const handleResend = () => {
    if (!canResend) return;

    console.log('Resend code requested');
    setTimer(120);
    setCanResend(false);
    setOtp('');
    inputRef.current?.focus();
  };

  const minutes = Math.floor(timer / 60);
  const seconds = timer % 60;

  return (
    <div className="container">
      <img
        src="/asor-automotive.png" // ← place your logo in public/
        alt="ASOR Automotive"
        className="logo"
      />

      <h1>Verify your number</h1>

      <p className="subtitle">
        Kindly check your spam box for your verification code
      </p>

      <form onSubmit={handleSubmit} className="form">
        <label className="input-label">Enter code</label>

        <input
          type="text"
          value={otp}
          onChange={(e) => handleChange(e.target.value)}
          ref={inputRef}
          className="otp-input"
          autoComplete="one-time-code"
          placeholder="Enter code"
        />

        <p className="timer">
          The code will expire in {minutes}:{seconds.toString().padStart(2, '0')}
        </p>

        <p className="resend">
          Didn't get a code?{' '}
          <button
            type="button"
            onClick={handleResend}
            disabled={!canResend}
            className={`resend-btn ${canResend ? 'active' : ''}`}
          >
            Resend
          </button>
        </p>

        <button type="submit" className="submit-btn">
          Next
        </button>
      </form>
    </div>
  );
}

export default App;
