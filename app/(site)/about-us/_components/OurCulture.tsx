import {AboutUsPageQueryResult} from "@/sanity.types";

const OurCulture = ({data}: {data: NonNullable<AboutUsPageQueryResult>}) => {
  return (
    <section className="dark-blue-gradient">
      <div className="max-width-container max-content-pannel grid gap-10 md:grid-cols-2 md:gap-21 lg:gap-42">
        <div className="flex flex-col gap-8">
          <div className="section-title border-b-hl-blue mx-0!">{data.ourCultureHeading}</div>
          <p className="text-[32px] leading-11 font-bold text-white">{data.ourCultureTitle}</p>
        </div>
        <div>
          <div className="max-w-[462px] text-lg text-white">{data.ourCultureDescription}</div>
        </div>
      </div>
    </section>
  );
};

export default OurCulture;
