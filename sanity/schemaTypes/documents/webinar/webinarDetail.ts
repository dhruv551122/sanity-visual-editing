/*eslint-disable */
import { VideoIcon } from "lucide-react";
import {CustomValidatorResult, defineField, defineType} from "sanity";

export const webinarDetail = defineType({
  name: "webinarDetail",
  title: "Webinar Detail",
  type: "document",
  icon: VideoIcon,
  groups: [
    {name: "seo", title: "SEO"},
    {name: "webinarDetail", title: "Webinar Detail"},
    {name: "webinarRegistration", title: "Webinar Registration"},
    {name: "recordedWebinar", title: "Recorded Webinar"},
  ],
  fields: [
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
      group: "seo",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "webinarTitle",
      title: "Webinar Title",
      type: "string",
      validation: (Rule) => Rule.required(),
      group: "webinarDetail",
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      validation: (Rule) => Rule.required(),
      options: {
        source: "webinarTitle",
      },
      group: "webinarDetail",
    }),
    defineField({
      name: "webinarDescription",
      title: "Webinar Description",
      type: "text",
      group: "webinarDetail",
    }),
    defineField({
      name: "webinarDetail",
      title: "Webinar Details",
      type: "array",
      of: [
        {
          type: "object",
          name: "webinarDetail",
          title: "Webinar Detail",
          fields: [
            defineField({
              name: "icon",
              title: "Icon",
              type: "image",
              validation: (Rule) => Rule.required().assetRequired(),
              options: {
                hotspot: true,
              },
              fields: [
                defineField({
                  name: "alt",
                  title: "Alt Text",
                  type: "string",
                  validation: (Rule) => Rule.required(),
                }),
              ],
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
          ],
        },
      ],
      validation: (Rule) => Rule.required(),
      group: "webinarDetail",
    }),
    defineField({
      name: "webinarRegistrationTitle",
      title: "Webinar Registration Title",
      type: "string",
      group: "webinarRegistration",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "webinarRegistrationDescription",
      title: "Webinar Registration Description",
      type: "text",
      group: "webinarRegistration",
    }),
    defineField({
      name: "webinarRegistrationButton",
      title: "Webinar Registration Button",
      type: "link",
      group: "webinarRegistration",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "isWebinarCompleted",
      title: "Is Webinar Completed",
      type: "boolean",
      group: "recordedWebinar",
      initialValue: false,
    }),
    defineField({
      name: "recordedWebinarTitle",
      title: "Recorded Webinar Title",
      type: "string",
      group: "recordedWebinar",
      validation: (Rule) => [
        Rule.custom((value: string | undefined, context: any): CustomValidatorResult => {
          if (context?.document?.isWebinarCompleted && !value) {
            return "Recorded Webinar Title is required";
          }
          return true;
        }),
      ],
    }),
    defineField({
      name: "recordedWebinarVideoUrl",
      title: "Recorded Webinar Video URL",
      type: "url",
      validation: (Rule) => [
        Rule.custom((value: string | undefined, context: any): CustomValidatorResult => {
          if (context?.document?.isWebinarCompleted && !value) {
            return "Recorded Webinar Video URL is required";
          }
          return true;
        }),
      ],
      group: "recordedWebinar",
    }),
  ],
});
