import { TagsIcon } from "lucide-react";
import {defineField} from "sanity";
import {defineType} from "sanity";

export const courseSubCategory = defineType({
  name: "courseSubCategory",
  title: "Course Sub Category",
  type: "document",
  icon: TagsIcon,
  fields: [
    defineField({
      name: "subCategoryName",
      title: "Sub Category Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "subCategoryDescription",
      title: "Sub Category Description",
      type: "blockContent",
      validation: (Rule) => Rule.required(),
    }),
  ],
});
