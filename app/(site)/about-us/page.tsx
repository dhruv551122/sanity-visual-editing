import {AboutUsPageQueryResult} from "@/sanity.types";
import {sanityFetch} from "@/sanity/lib/live";
import {aboutUsPageQuery} from "@/sanity/lib/query";
import {notFound} from "next/navigation";
import HeroBanner from "./_components/HeroBanner";
import OurTeam from "./_components/OurTeam";
import WhatDrivesUs from "./_components/WhatDrivesUs";
import OurCulture from "./_components/OurCulture";
import LetsWorkTogether from "./_components/LetsWorkTogether";
import HudsonLakeCares from "./_components/HudsonLakeCares";
import WhatSetsUsApart from "./_components/WhatSetsUsApart";

export const generateMetadata = async () => {
  const {data: aboutUsPage} = await sanityFetch<NonNullable<AboutUsPageQueryResult>>({
    query: aboutUsPageQuery,
  });
  if (!aboutUsPage) notFound();
  return {
    title: aboutUsPage.seo.seoTitle,
    description: aboutUsPage.seo.seoDescription,
    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_DOMAIN_URL}/about-us`,
    },
  };
};

const AboutUsPage = async () => {
  const {data: aboutUsPage} = await sanityFetch<NonNullable<AboutUsPageQueryResult>>({
    query: aboutUsPageQuery,
  });

  return (
    <div>
      <HeroBanner data={aboutUsPage} />
      <OurTeam data={aboutUsPage} />
      <WhatDrivesUs data={aboutUsPage} />
      <OurCulture data={aboutUsPage} />
      <WhatSetsUsApart data={aboutUsPage} />
      <HudsonLakeCares data={aboutUsPage} />
      <LetsWorkTogether data={aboutUsPage} />
    </div>
  );
};

export default AboutUsPage;
