import {Button} from "@/components/ui/button";
import { SanityImage } from "@/componets/common/image";
import {AboutUsPageQueryResult} from "@/sanity.types";
import Link from "next/link";

const OurTeam = ({data}: {data: NonNullable<AboutUsPageQueryResult>}) => {
  return (
    <section className="max-width-container relative">
      <SanityImage
        src={data.ourTeamBackgroundImage}
        alt={data.ourTeamBackgroundImage.alt}
        fill
        className="-z-1 object-cover"
      />
      <div className="grid-cols-2 lg:grid">
        <div className="max-content-pannel flex flex-col gap-13 lg:pr-8!">
          <div className="section-title border-b-hl-light-blue mx-0!">{data.ourTeamHeading}</div>
          <p className="font-kepler-std-condensed-subhead max-w-[512px] text-[80px] leading-22 text-white">
            {data.ourTeamTitle}
          </p>
          <p className="text-lg text-white lg:max-w-[439px]">{data.ourTeamDescription}</p>
          <Link
            className="w-fit"
            href={data.ourTeamButton.link}
            target={data.ourTeamButton.openInNewTab ? "_blank" : "_self"}
          >
            <Button
              className="bg-hl-light-blue hover:bg-hl-light-blue/80"
            >
              {data.ourTeamButton.label}
            </Button>
          </Link>
        </div>
        <div className="relative min-h-[598px]">
          <SanityImage
            src={data.ourTeamImage}
            alt={data.ourTeamImage.alt}
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default OurTeam;
