import { SanityImage } from "@/componets/common/image";
import {AboutUsPageQueryResult} from "@/sanity.types";

const HudsonLakeCares = ({data}: {data: NonNullable<AboutUsPageQueryResult>}) => {
  return (
    <section className="bg-splashy-blue/35">
      <div className="max-width-container grid items-center md:grid-cols-2">
        <div className="max-content-pannel ml-0! flex flex-col gap-6 md:px-15! lg:px-32!">
          <div className="text-hl-dark-blue text-[32px] leading-11 font-bold">
            {data.hudsonLakeCaresTitle}
          </div>
          <div className="text-lg">{data.hudsonLakeCaresDescription}</div>
        </div>
        <SanityImage
          src={data.hudsonLakeCaresImage}
          alt={data.hudsonLakeCaresImage.alt}
          width={728}
          height={537}
          className="object-cover"
        />
      </div>
    </section>
  );
};

export default HudsonLakeCares;
