import { Button } from "@/components/ui/button";
import {AboutUsPageQueryResult} from "@/sanity.types";
import Link from "next/link";

const LetsWorkTogether = ({data}: {data: NonNullable<AboutUsPageQueryResult>}) => {
  return (
    <section className="medium-blue-gradient">
      <div className="max-width-container max-content-pannel flex flex-col items-center gap-7">
        <div className="font-kepler-std-condensed-subhead text-center text-[80px] leading-[100px] text-white">
          {data.letsWorkTogetherHeading}
        </div>
        <Link href={data.letsWorkTogetherButton.link} className="w-fit">
          <Button>
            {data.letsWorkTogetherButton.label}
          </Button>
        </Link>
      </div>
    </section>
  );
};

export default LetsWorkTogether;
