import React from "react";

const WeatherLoader: React.FC = () => (
  <div className="flex flex-col justify-center items-center w-full max-w-md mx-auto p-8">
    <svg
      width="160"
      height="120"
      viewBox="0 0 120 80"
      xmlns="http://www.w3.org/2000/svg"
      className="mb-4"
    >
      <defs>
        {/* Gradient for clouds */}
        <linearGradient id="cloudGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: "#e3f2fd", stopOpacity: 1 }} />
          <stop offset="50%" style={{ stopColor: "#bbdefb", stopOpacity: 1 }} />
          <stop
            offset="100%"
            style={{ stopColor: "#90caf9", stopOpacity: 1 }}
          />
        </linearGradient>

        {/* Shadow gradient */}
        <linearGradient id="shadowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop
            offset="0%"
            style={{ stopColor: "#1976d2", stopOpacity: 0.3 }}
          />
          <stop
            offset="100%"
            style={{ stopColor: "#1565c0", stopOpacity: 0.1 }}
          />
        </linearGradient>
      </defs>

      {/* Background cloud (larger, slower) */}
      <g opacity="0.6">
        <path
          d="M25 45 C20 45, 15 40, 15 35 C15 25, 25 20, 35 25 C40 15, 55 15, 60 25 C70 20, 80 25, 80 35 C80 40, 75 45, 70 45 Z"
          fill="url(#shadowGradient)"
        >
          <animateTransform
            attributeName="transform"
            attributeType="XML"
            type="translate"
            values="0,0; 15,0; 0,0"
            dur="4s"
            repeatCount="indefinite"
          />
        </path>
      </g>

      {/* Main cloud (medium) */}
      <g>
        <path
          d="M30 50 C25 50, 20 45, 20 40 C20 30, 30 25, 40 30 C45 20, 60 20, 65 30 C75 25, 85 30, 85 40 C85 45, 80 50, 75 50 Z"
          fill="url(#cloudGradient)"
        >
          <animateTransform
            attributeName="transform"
            attributeType="XML"
            type="translate"
            values="0,0; -10,0; 0,0"
            dur="3s"
            repeatCount="indefinite"
          />
        </path>
      </g>

      {/* Front cloud (smaller, faster) */}
      <g>
        <path
          d="M40 55 C35 55, 30 50, 30 45 C30 38, 37 35, 45 38 C48 30, 60 30, 63 38 C70 35, 77 38, 77 45 C77 50, 72 55, 67 55 Z"
          fill="url(#cloudGradient)"
          opacity="0.9"
        >
          <animateTransform
            attributeName="transform"
            attributeType="XML"
            type="translate"
            values="0,0; 20,0; 0,0"
            dur="2.5s"
            repeatCount="indefinite"
          />
        </path>
      </g>

      {/* Floating dots for atmospheric effect */}
      <circle cx="25" cy="35" r="1.5" fill="#64b5f6" opacity="0.7">
        <animate
          attributeName="cy"
          values="35; 25; 35"
          dur="2s"
          repeatCount="indefinite"
        />
        <animate
          attributeName="opacity"
          values="0.7; 0.3; 0.7"
          dur="2s"
          repeatCount="indefinite"
        />
      </circle>

      <circle cx="85" cy="40" r="1" fill="#42a5f5" opacity="0.5">
        <animate
          attributeName="cy"
          values="40; 30; 40"
          dur="3s"
          repeatCount="indefinite"
        />
        <animate
          attributeName="opacity"
          values="0.5; 0.2; 0.5"
          dur="3s"
          repeatCount="indefinite"
        />
      </circle>

      <circle cx="60" cy="25" r="1.2" fill="#2196f3" opacity="0.6">
        <animate
          attributeName="cy"
          values="25; 15; 25"
          dur="2.5s"
          repeatCount="indefinite"
        />
        <animate
          attributeName="opacity"
          values="0.6; 0.2; 0.6"
          dur="2.5s"
          repeatCount="indefinite"
        />
      </circle>

      {/* Loading text */}
      <text
        x="60"
        y="72"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="10"
        fill="#1976d2"
        opacity="0.8"
      >
        <animate
          attributeName="opacity"
          values="0.8; 0.3; 0.8"
          dur="1.5s"
          repeatCount="indefinite"
        />
        Loading weather...
      </text>
    </svg>
  </div>
);

export default WeatherLoader;
