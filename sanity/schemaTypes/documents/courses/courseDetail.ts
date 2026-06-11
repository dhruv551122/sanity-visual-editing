import { BookOpenIcon } from "lucide-react";
import {defineArrayMember, defineField, defineType} from "sanity";

export const courseDetail = defineType({
  name: "courseDetail",
  title: "Course Detail",
  type: "document",
  icon: BookOpenIcon,
  fields: [
    defineField({
      name: "courseDates",
      title: "Course Dates",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "courseStartDate",
      title: "Course Start Date",
      type: "date",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "courseEndDate",
      title: "Course End Date",
      type: "date",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "pricing",
      title: "Pricing",
      description: "Pricing for the course in USD",
      type: "array",
      of: [
        defineArrayMember({
          name: "price",
          title: "Price",
          type: "object",
          fields: [
            defineField({
              name: "isActive",
              title: "Is Active",
              type: "boolean",
              initialValue: false,
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "title",
              title: "Title",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "description",
              title: "Description",
              type: "text",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "price",
              title: "Price",
              type: "number",
              description: "Price of the course in USD",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "lmsTrackIdPriceKey",
              title: "LMS Track ID Price Key",
              type: "string",
              description: "LMS track id price key for the course",
            }),
            defineField({
              name: "pendingAmount",
              title: "Pending Amount",
              description: "Amount that is pending to be paid",
              type: "number",
              initialValue: 0,
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "pendingAmountLmsTrackIdPriceKey",
              title: "Pending Amount LMS Track ID Price Key",
              type: "string",
              description: "Pending amount lms track id price key for the course",
            }),
            defineField({
              name: "emailTemplate",
              title: "Email Template",
              type: "reference",
              to: [{type: "emailTemplateDetail"}],
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: {
              title: "title",
              isActive: "isActive",
            },
            prepare: ({title, isActive}) => ({
              title: title,
              subtitle: isActive ? "Active" : "Inactive",
            }),
          },
        }),
      ],
      validation: (Rule) => Rule.required(),
    }),
  ],
});
