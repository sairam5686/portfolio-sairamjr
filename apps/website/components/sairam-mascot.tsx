'use client';

import { Mascot } from 'page-mascot';

export const SairamMascot = () => {
  return (
    <Mascot
      directions="/mascots/sairam-directions.webp"
      reactions="/mascots/sairam-reactions.webp"
      size={160}
      label="Pixelated Sairam mascot"
      className="shrink-0 [image-rendering:pixelated]"
    />
  );
};
