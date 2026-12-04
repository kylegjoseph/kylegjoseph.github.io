import { useState } from 'react';
import { SITE_META } from '../data/projects';

export function StudioPage() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      aria-label="Gowanus Brooklyn Studio"
      className="w-full max-w-[1600px] mx-auto px-[6vw] md:px-[3vw] pt-4 pb-16 md:pt-8 md:pb-24"
    >
      <div className="max-w-[980px] mx-auto">
        <div className="w-full bg-neutral-950 overflow-hidden">
          {!imgFailed ? (
            <img
              src={SITE_META.studioImage}
              alt="Kyle Joseph's recording studio in Gowanus, Brooklyn"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-auto block object-cover"
            />
          ) : (
            <div className="w-full aspect-[3/2] bg-neutral-900 flex items-center justify-center">
              <span className="font-display text-white/70 text-lg">
                Studio — Gowanus, Brooklyn
              </span>
            </div>
          )}
        </div>

        <div className="mt-8 md:mt-10 text-center max-w-[740px] mx-auto">
          <p className="text-[1rem] md:text-[1.08rem] font-light text-white leading-[1.6]">
            {SITE_META.studioBio}
          </p>
        </div>
      </div>
    </section>
  );
}
