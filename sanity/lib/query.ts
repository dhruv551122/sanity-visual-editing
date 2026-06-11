import { groq } from "next-sanity";

export const homeQuery = groq`*[_type == "home"][0]`;

export const aboutUsPageQuery = groq`*[_type == "aboutUs"][0]`;