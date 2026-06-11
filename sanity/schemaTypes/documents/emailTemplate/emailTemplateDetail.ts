import { MailIcon } from "lucide-react";
import {defineField, defineType} from "sanity";

export const emailTemplateDetail = defineType({
  name: "emailTemplateDetail",
  title: "Email Template Detail",
  type: "document",
  icon: MailIcon,
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "userEmailSubject",
      title: "User Email Subject",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "adminEmailSubject",
      title: "Admin Email Subject",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "templateCode",
      title: "Template Code",
      type: "code",
      options: {
        language: "html",
      },
      validation: (Rule) => Rule.required(),
    }),
  ],
});
