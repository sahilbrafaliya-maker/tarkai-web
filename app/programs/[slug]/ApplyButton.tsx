'use client';

import { openAdmissionPopup } from '@/app/components/AdmissionPopup';

export default function ApplyButton({ programTitle }: { programTitle: string }) {
  return (
    <button
      type="button"
      onClick={() => openAdmissionPopup(programTitle)}
      className="w-full text-center text-sm bg-white hover:bg-[#20A6A8] text-[#071518] hover:text-white font-semibold py-3.5 rounded-full transition-all duration-300 inline-flex items-center justify-center gap-2 cursor-pointer"
    >
      <span>Enroll Now</span>
      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    </button>
  );
}

