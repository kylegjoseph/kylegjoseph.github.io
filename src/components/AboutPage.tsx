import { useState } from 'react';
import { SITE_META } from '../data/projects';

export function AboutPage() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      aria-label="About Kyle Joseph"
      className="w-full max-w-[1600px] mx-auto px-[6vw] md:px-[3vw] pt-4 pb-16 md:pt-8 md:pb-24"
    >
      <div className="max-w-[980px] mx-auto">
        <div className="w-full bg-neutral-950 overflow-hidden">
          {!imgFailed ? (
            <img
              src={SITE_META.aboutImage}
              alt="Kyle Joseph in the recording studio"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-auto block object-cover"
            />
          ) : (
            <div className="w-full aspect-[3/2] bg-neutral-900 flex items-center justify-center">
              <span className="font-display text-white/70 text-lg">
                Kyle Joseph
              </span>
            </div>
          )}
        </div>

        <div className="mt-8 md:mt-10 space-y-4 text-center">
          <p className="text-[1rem] md:text-[1.08rem] font-light text-white leading-[1.6]">
            {SITE_META.bio}
          </p>
          <p className="text-[1rem] md:text-[1.08rem] font-light text-white leading-[1.6]">
            {SITE_META.inquiryPrefix}
            <a
              href={`mailto:${SITE_META.email}`}
              className="underline underline-offset-[4px] decoration-1 decoration-white/80 hover:opacity-75 transition-opacity duration-150 focus-visible:outline-1 focus-visible:outline-white focus-visible:outline-offset-4"
            >
              {SITE_META.email}
            </a>
          </p>
          <p className="text-[0.88rem] font-light text-white/85 pt-1">
            {SITE_META.photoCredit}
          </p>
        </div>
      </div>
    </section>
  );
}
