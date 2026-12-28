'use client';

import Header from '@/components/layout/header';
import FloatingQuickBar from '@/components/layout/FloatingQuickBar';
import FolderContainer from '@/components/folders/FolderContainer';

export default function Home() {
  return (
    <main id="top" className="min-h-screen flex flex-col items-center justify-start pb-16 bg-[#252424]">
      {/* Sticky quick-action bar after scrolling past hero */}
      <FloatingQuickBar />

      {/* Top Header & Recruiter Status Strip */}
      <Header />

      {/* Main Single-Column ID Card & Dossier Component */}
      <FolderContainer />
    </main>
  );
}
