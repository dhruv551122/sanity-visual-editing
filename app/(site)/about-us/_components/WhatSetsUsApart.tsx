import {Button} from "@/components/ui/button";
import { SanityImage } from "@/componets/common/image";
import {cn} from "@/lib/utils";
import {AboutUsPageQueryResult} from "@/sanity.types";
import Link from "next/link";

const WhatSetsUsApart = ({data}: {data: NonNullable<AboutUsPageQueryResult>}) => {
  return (
    <section className="max-width-container">
      <div className="max-content-pannel flex flex-col gap-13">
        <div className="section-title text-hl-dark-blue! border-b-hl-orange">
          {data.whatSetsUsApartHeading}
        </div>
        <div className="text-hl-dark-blue font-kepler-std-condensed-subhead text-center text-[80px] leading-[100px]">
          {data.whatSetsUsApartTitle}
        </div>
        {data.whatSetsUsApartList.map((item, index) => (
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-0" key={item._key}>
            <div
              className={cn(
                "flex flex-col justify-center gap-10",
                index % 2 === 0 ? "md:order-1" : "md:order-2",
                index % 2 === 0 ? "md:pr-22" : "md:pl-16",
              )}
            >
              <div className="text-hl-dark-blue text-[32px] leading-11 font-bold">{item.title}</div>
              <div className={cn("text-lg", index % 2 === 0 ? "max-w-[464px]" : "max-w-[487px]")}>
                {item.description}
              </div>
            </div>
            <div
              className={cn(
                "relative min-h-[400px]",
                index % 2 === 0 ? "md:order-2" : "md:order-1",
              )}
            >
              <SanityImage src={item.image} alt={item.image.alt} fill className="object-cover" />
            </div>
          </div>
        ))}
        <Link
          href={data.whatSetsUsApartButton.link}
          className="mx-auto w-fit"
          target={data.whatSetsUsApartButton.openInNewTab ? "_blank" : "_self"}
        >
          <Button
            className="bg-hl-light-blue hover:bg-hl-light-blue/80"
          >
            {data.whatSetsUsApartButton.label}
          </Button>
        </Link>
      </div>
    </section>
  );
};

export default WhatSetsUsApart;
