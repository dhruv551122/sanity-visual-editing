import { SanityImage } from "@/componets/common/image";
import {AboutUsPageQueryResult} from "@/sanity.types";

const HeroBanner = ({data}: {data: NonNullable<AboutUsPageQueryResult>}) => {
  return (
    <section className="relative py-52!">
      <SanityImage
        src={data.heroBannerImage}
        alt={data.heroBannerImage.alt}
        fill
        className="-z-1 object-cover"
      />
      <div className="max-width-container max-content-pannel flex flex-col items-center justify-center gap-10">
        <div className="section-title border-b-hl-orange">{data.heroBannerTitle}</div>
        <p className="font-kepler-std-condensed-subhead max-w-[856px] text-center text-lg text-[80px] leading-[100px] text-white">
          {data.heroBannerDescription}
        </p>
      </div>
    </section>
  );
};

export default HeroBanner;
