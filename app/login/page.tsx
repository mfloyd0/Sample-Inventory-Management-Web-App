'use client'

import React, { useState } from 'react';
import { Boxes } from "lucide-react";

// Define the shape of our error messages for type safety
interface FormErrors {
  email?: string;
  password?: string;
  api?: string;
}

export default function LoginPage() {
  // 1. Manage state with explicit TypeScript types
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // 2. Client-side input validation logic
  const validateForm = (): boolean => {
    const tempErrors: FormErrors = {};
    
    if (!email) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = 'Please enter a valid email address';
    }

    if (!password) {
      tempErrors.password = 'Password is required';
    } else if (password.length < 6) {
      tempErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  // 3. Form submit handler typed with React's FormEvent
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      // Mocking an API authentication call
      const response = await fetch('https://example.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        throw new Error('Invalid email or password');
      }

      const data = await response.json();
      console.log('Login successful! Token:', data.token);
      // Route the user to a dashboard page here
      
    } catch (err: any) {
      setErrors({ api: err.message || 'Something went wrong. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-zinc-950 font-sans">
      <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-8 shadow-sm shadow-black/20 w-full max-w-[400px]">

              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-md bg-emerald-400/10 text-emerald-300 ring-1 ring-emerald-400/20">
          <Boxes size={26} aria-hidden="true" />
        </div>
        <h2 className="text-3xl font-bold text-center text-white mt-0 mr-0 mb-6 ml-0">Sign In</h2>
        
        {errors.api && <div style={styles.apiError}>{errors.api}</div>}

        <form onSubmit={handleSubmit} noValidate>
          {/* Email Input Field */}
          <div className='mb-5'>
            <label htmlFor="email" className='block .mb-2 text-sm font-medium text-zinc-400 mb-2'>Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
              className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
              placeholder="you@example.com"
            />
            {errors.email && <span style={styles.errorText}>{errors.email}</span>}
          </div>

          {/* Password Input Field */}
          <div className='mb-5'>
            <label htmlFor="password" className='block .mb-2 text-sm font-medium text-zinc-400  mb-2'>Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
              className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
              placeholder="••••••••"
            />
            {errors.email && <span style={styles.errorText}>{errors.password}</span>}
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            disabled={isLoading} 
            className="w-full rounded-md-[6px] mt-2 text-medium p-3 bg-emerald-400 px-4 py-2 text-base font-semibold text-zinc-950 shadow-sm shadow-emerald-950/40 hover:bg-emerald-300"
          >
            {isLoading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}


const styles: Record<string, React.CSSProperties> = {
  errorText: {
    color: '#dc2626',
    fontSize: '0.75rem',
    marginTop: '0.25rem',
    display: 'block'
  },
  apiError: {
    backgroundColor: '#fee2e2',
    color: '#b91c1c',
    padding: '0.75rem',
    borderRadius: '6px',
    fontSize: '0.875rem',
    marginBottom: '1.25rem',
    textAlign: 'center'
  }
};