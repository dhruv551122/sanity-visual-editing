import { BookOpenIcon } from "lucide-react";
import {defineField, defineType} from "sanity";

export const courses = defineType({
  name: "courses",
  title: "Courses",
  type: "document",
  icon: BookOpenIcon,
  groups: [
    {name: "seo", title: "SEO"},
    {name: "heroBanner", title: "Hero Banner"},
    {name: "getStarted", title: "Get Started"},
    {name: "filter", title: "Filter"},
    {name: "stateLicensing", title: "State Licensing"},
  ],
  fields: [
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
      group: "seo",
      validation: (Rule) => Rule.required(),
    }),
    //herobanner
    defineField({
      name: "heroBannerHeading",
      title: "Hero Banner Heading",
      type: "string",
      group: "heroBanner",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "heroBannerTitle",
      title: "Hero Banner Title",
      type: "blockContent",
      group: "heroBanner",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "heroBannerImage",
      title: "Hero Banner Image",
      type: "image",
      group: "heroBanner",
      validation: (Rule) => Rule.required(),
      options: {
        hotspot: true,
      },
    }),
    //getstarted
    defineField({
      name: "getStartedTitle",
      title: "Get Started Heading",
      type: "string",
      group: "getStarted",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "getStartedDescription",
      title: "Get Started Description",
      type: "blockContent",
      group: "getStarted",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "getStartedButton",
      title: "Get Started Button",
      type: "link",
      group: "getStarted",
      validation: (Rule) => Rule.required(),
    }),
    //filter
    defineField({
      name: "filterTitle",
      title: "Filter Title",
      type: "string",
      group: "filter",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "filterDescription",
      title: "Filter Description",
      type: "blockContent",
      group: "filter",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "schoolListTitle",
      title: "School List Title",
      type: "string",
      group: "filter",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "trackListTitle",
      title: "Track List Title",
      type: "string",
      group: "filter",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "courseListTitle",
      title: "Course List Title",
      type: "string",
      group: "filter",
      validation: (Rule) => Rule.required(),
    }),
    //state licensing
    defineField({
      name: "stateLicensingList",
      title: "State Licensing List",
      type: "array",
      group: "stateLicensing",
      of: [
        defineField({
          name: "stateLicensingItem",
          title: "State Licensing Item",
          type: "object",
          validation: (Rule) => Rule.required(),
          fields: [
            defineField({
              name: "stateName",
              title: "State Name",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "requirementsTitle",
              title: "Requirements Title",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "requirements",
              title: "Requirements",
              type: "blockContent",
            }),
            defineField({
              name: "stateLink",
              title: "State Link",
              type: "url",
            }),
          ],
        }),
      ],
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: "seo.seoTitle",
    },
  },
});
