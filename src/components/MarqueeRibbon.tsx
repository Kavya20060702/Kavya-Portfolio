import React from 'react';

const MARQUEE_ITEMS = [
  'Full-Stack Development',
  'Artificial Intelligence & Machine Learning',
  'Natural Language Processing',
  'Software Engineering',
  'Chest X-Ray AI Research (0.788 AUROC)',
  'Smart Item Recovery SOA Research',
  'HealthScope Analytics Research',
  'LeetCode 1860 Knight',
  'CodeChef 2-Star (1526)',
  'ISRO · Microsoft · Princeton · AWS · Duke · UMich',
];

export const MarqueeRibbon: React.FC = () => {
  return (
    <div
      className="marquee-wrapper relative overflow-hidden border-y border-[#17161E]/12 bg-[#17161E] py-3 text-[#FFF9FE] select-none"
      aria-label="Portfolio highlights"
    >
      <div className="animate-marquee items-center">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center gap-6 pr-6">
            {MARQUEE_ITEMS.map((item) => (
              <span
                key={`${dup}-${item}`}
                className="inline-flex items-center gap-6 text-xs sm:text-sm font-medium tracking-wide whitespace-nowrap"
              >
                <span>{item}</span>
                <span aria-hidden="true" className="text-[#D7C6F3]">
                  ✦
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
