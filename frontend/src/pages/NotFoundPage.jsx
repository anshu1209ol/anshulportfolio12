import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useRouteMeta } from '../lib/useRouteMeta';

const NotFoundPage = () => {
  useRouteMeta('404 — Route Not Found', 'Interactive 404 route recovery on Ansul.exe.');
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setOffset({
      x: ((e.clientX - r.left) / r.width - 0.5) * 32,
      y: ((e.clientY - r.top) / r.height - 0.5) * 32,
    });
  };

  return (
    <div
      onPointerMove={handleMove}
      className="min-h-screen bg-void flex items-center justify-center px-5 pt-16"
    >
      <div className="max-w-xl w-full text-center space-y-6">
        <div
          className="font-display font-extrabold text-[6rem] sm:text-[9rem] leading-none text-transparent bg-clip-text bg-gradient-to-r from-warm via-text-primary to-cool select-none"
          style={{
            transform: `translate(${offset.x}px, ${offset.y}px)`,
            transition: 'transform 0.2s ease-out',
          }}
        >
          404
        </div>
        <h1 className="text-2xl font-display font-bold text-text-primary">
          This node isn&apos;t mapped.
        </h1>
        <p className="text-sm text-text-secondary">
          The requested path does not exist in Ansul.exe. Jump back to a verified route below.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2 text-xs font-mono">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-text-primary text-void font-semibold hover:bg-cool transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Home</span>
          </Link>
          <Link to="/projects" className="px-4 py-2.5 border border-hairline hover:border-cool">
            Projects
          </Link>
          <Link to="/explore" className="px-4 py-2.5 border border-hairline hover:border-warm">
            Explore 3D
          </Link>
          <Link to="/recruiter" className="px-4 py-2.5 border border-hairline hover:border-cool">
            Recruiter View
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
