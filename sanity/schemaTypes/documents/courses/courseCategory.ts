import {orderRankField} from "@sanity/orderable-document-list";
import { TagIcon } from "lucide-react";
import {defineField, defineType} from "sanity";

export const courseCategory = defineType({
  name: "courseCategory",
  title: "Course Category",
  type: "document",
  icon: TagIcon,
  fields: [
    defineField({
      name: "categoryName",
      title: "Category Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "categoryImage",
      title: "Category Image",
      type: "image",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "categoryDescription",
      title: "Category Description",
      type: "blockContent",
      validation: (Rule) => Rule.required(),
    }),
    orderRankField({
      type: "courseCategory",
      newItemPosition: "before",
      readOnly: true,
    }),
  ],
});
