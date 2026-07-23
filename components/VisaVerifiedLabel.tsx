import { VISA_DATA_LAST_VERIFIED } from '@/lib/mockData';

export default function VisaVerifiedLabel({ className = '' }: { className?: string }) {
  return (
    <span className={`text-[10px] text-ixigo-gray ${className}`}>
      Visa data verified: {VISA_DATA_LAST_VERIFIED}
    </span>
  );
}
