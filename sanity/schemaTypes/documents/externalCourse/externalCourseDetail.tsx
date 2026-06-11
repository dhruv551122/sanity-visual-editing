import { BookOpenIcon } from "lucide-react";
import {defineField, defineType} from "sanity";

export const externalCourseDetail = defineType({
  name: "externalCourseDetail",
  title: "External Course Detail",
  type: "document",
  icon: BookOpenIcon,
  fields: [
    defineField({
      name: "courseTitle",
      title: "Course Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "courseLink",
      title: "Course Link",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "openInNewTab",
      title: "Open in New Tab",
      type: "boolean",
      initialValue: false,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "courseShortDescription",
      title: "Course Short Description",
      type: "text",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "courseImage",
      title: "Course Image",
      type: "image",
      validation: (Rule) => Rule.required(),
    }),
  ],
});
