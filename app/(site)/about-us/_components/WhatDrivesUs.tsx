import { SanityImage } from "@/componets/common/image";
import {AboutUsPageQueryResult} from "@/sanity.types";

const WhatDrivesUs = ({data}: {data: NonNullable<AboutUsPageQueryResult>}) => {
  return (
    <section className="max-width-container">
      <div className="max-content-pannel grid gap-24 md:grid-cols-2">
        <div className="order-2 flex items-center justify-center md:order-1">
          <SanityImage
            src={data.whatDrivesUsImage}
            alt={data.whatDrivesUsImage.alt}
            width={1024}
            height={1024}
            className="aspect-square rounded-full object-cover object-[60%]"
          />
        </div>
        <div className="order-1 flex flex-col justify-center gap-11 md:order-2">
          <div className="section-title border-b-hl-orange text-hl-dark-blue! mx-0!">
            {data.whatDrivesUsHeading}
          </div>
          <div className="flex flex-col gap-1">
            <p className="font-kepler-std-condensed-subhead text-hl-dark-blue text-[80px] leading-22">
              {data.whatDrivesUsTitle}
            </p>
            <p className="max-w-[452px] text-lg">{data.whatDrivesUsDescription}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatDrivesUs;
