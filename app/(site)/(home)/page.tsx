import { HomeQueryResult } from "@/sanity.types";
import { sanityFetch } from "@/sanity/lib/live";
import { homeQuery } from "@/sanity/lib/query";

const HomePage = async () => {
 const {data} = await sanityFetch<NonNullable<HomeQueryResult>>({
  query: homeQuery,
 });
  return (
    <div>
     {data.title}
    </div>
  );
};

export default HomePage;
