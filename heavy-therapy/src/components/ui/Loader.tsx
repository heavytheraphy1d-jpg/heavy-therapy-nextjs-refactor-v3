import Image from 'next/image';
export function Loader(){
  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden place-items-center bg-[#020202] text-heavy-white opacity-0 md:grid" aria-hidden="true">
      <div className="grid place-items-center text-center">
        <Image src="/assets/logo.webp" alt="Heavy Therapy logo" width={120} height={120} className="rounded-full opacity-40" />
      </div>
    </div>
  );
}
