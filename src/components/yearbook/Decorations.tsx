'use client';
import { useEffect, useState } from 'react';
import { Lottie } from 'lottie-react';
export function Sun({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="40"
      height="40"
      viewBox="0 0 60 60"
      fill="none"
      aria-hidden="true"
    >
      <g stroke="#ae874c" strokeWidth="2.5" strokeLinecap="round">
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d="M30 3v7" transform={`rotate(${i * 30} 30 30)`} />
        ))}
        <circle cx="30" cy="30" r="14" fill="#e7c77d" stroke="none" />
        <path d="M24 32q6 7 12 0" />
        <path d="M25 26v1M35 26v1" />
      </g>
    </svg>
  );
}
export function Sprig({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="84"
      height="132"
      viewBox="0 0 84 132"
      fill="none"
      aria-hidden="true"
    >
      <path d="M39 129Q35 68 61 9" stroke="#869c78" strokeWidth="2" />
      <path
        d="M42 108Q8 110 13 82q27 0 29 26M42 92q35-7 31-30-30 8-31 30M45 73Q13 69 23 44q23 5 22 29M50 52q33-8 28-28-23 1-28 28M56 31Q36 17 49 2q18 6 7 29"
        fill="#a8b895"
      />
    </svg>
  );
}
export function Rainbow() {
  return (
    <svg viewBox="0 0 120 75" width="110" aria-hidden="true">
      {['#c78b77', '#dfba72', '#aab99b', '#a8bec7'].map((c, i) => (
        <path
          key={c}
          d={`M${10 + i * 12} 65a${50 - i * 12} ${50 - i * 12} 0 0 1 ${100 - i * 24} 0`}
          fill="none"
          stroke={c}
          strokeWidth="10"
        />
      ))}
    </svg>
  );
}
export function Sparkle() {
  const [data, setData] = useState<object>();
  useEffect(() => {
    fetch('/yearbook/animations/star.json')
      .then((r) => r.json())
      .then(setData)
      .catch(() => {});
  }, []);
  return (
    <span className="lottie-star">
      {data ? <Lottie src={data} autoplay loop={false} aria-hidden="true" /> : '✦'}
    </span>
  );
}
