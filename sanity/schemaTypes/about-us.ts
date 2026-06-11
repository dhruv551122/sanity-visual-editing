import {Users} from "lucide-react";
import {defineField, defineType} from "sanity";

export const aboutUs = defineType({
  name: "aboutUs",
  title: "About Us Page",
  type: "document",
  icon: Users,
  groups: [
    {name: "seo", title: "SEO"},
    {name: "heroBanner", title: "Hero Banner"},
    {name: "ourTeam", title: "Our Team"},
    {name: "whatDrivesUs", title: "What Drives Us"},
    {name: "ourCulture", title: "Our Culture"},
    {name: "whatSetsUsApart", title: "what sets us apart"},
    {name: "hudsonLakeCares", title: "HudsonLake Cares"},
    {name: "letsWorkTogether", title: "Lets Work Together"},
  ],
  fields: [
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
      group: "seo",
      validation: (Rule) => Rule.required(),
    }),
    /** Hero Banner */
    defineField({
      name: "heroBannerTitle",
      title: "Hero Banner Title",
      type: "string",
      group: "heroBanner",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "heroBannerDescription",
      title: "Hero Banner Description",
      type: "text",
      group: "heroBanner",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "heroBannerImage",
      title: "Hero Banner Image",
      type: "image",
      group: "heroBanner",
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
    /** Our Team */
    defineField({
      name: "ourTeamHeading",
      title: "Our Team Heading",
      type: "string",
      group: "ourTeam",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "ourTeamTitle",
      title: "Our Team Title",
      type: "string",
      group: "ourTeam",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "ourTeamDescription",
      title: "Our Team Description",
      type: "text",
      group: "ourTeam",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "ourTeamBackgroundImage",
      title: "Our Team Background Image",
      type: "image",
      group: "ourTeam",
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
      name: "ourTeamImage",
      title: "Our Team Image",
      type: "image",
      group: "ourTeam",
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
      name: "ourTeamButton",
      title: "Our Team Button",
      type: "link",
      group: "ourTeam",
      validation: (Rule) => Rule.required(),
    }),

    // what drives us
    defineField({
      name: "whatDrivesUsHeading",
      title: "What Drives Us Heading",
      type: "string",
      group: "whatDrivesUs",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "whatDrivesUsTitle",
      title: "What Drives Us Title",
      type: "string",
      group: "whatDrivesUs",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "whatDrivesUsDescription",
      title: "What Drives Us Description",
      type: "text",
      group: "whatDrivesUs",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "whatDrivesUsImage",
      title: "What Drives Us  Image",
      type: "image",
      group: "whatDrivesUs",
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
    // OUR CULTURE
    defineField({
      name: "ourCultureHeading",
      title: "Our Culture Heading",
      type: "string",
      group: "ourCulture",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "ourCultureTitle",
      title: "Our Culture Title",
      type: "string",
      group: "ourCulture",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "ourCultureDescription",
      title: "Our Culture Description",
      type: "text",
      group: "ourCulture",
      validation: (Rule) => Rule.required(),
    }),

    // what sets us apart
    defineField({
      name: "whatSetsUsApartHeading",
      title: "What Sets Us Apart Heading",
      type: "string",
      group: "whatSetsUsApart",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "whatSetsUsApartTitle",
      title: "What Sets Us Apart Title",
      type: "string",
      group: "whatSetsUsApart",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "whatSetsUsApartList",
      title: "What Sets Us Apart List",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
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
              name: "image",
              title: "Image",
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
          ],
        },
      ],
      group: "whatSetsUsApart",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "whatSetsUsApartButton",
      title: "What Sets Us Apart Button",
      type: "link",
      group: "whatSetsUsApart",
      validation: (Rule) => Rule.required(),
    }),
    // HudsonLake Cares
    defineField({
      name: "hudsonLakeCaresTitle",
      title: "HudsonLake Cares Title",
      type: "string",
      group: "hudsonLakeCares",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "hudsonLakeCaresDescription",
      title: "HudsonLake Cares Description",
      type: "text",
      group: "hudsonLakeCares",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "hudsonLakeCaresImage",
      title: "HudsonLake Cares Image",
      type: "image",
      group: "hudsonLakeCares",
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

    // Lets Work Together
    defineField({
      name: "letsWorkTogetherHeading",
      title: "Lets Work Together Heading",
      type: "string",
      group: "letsWorkTogether",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "letsWorkTogetherButton",
      title: "Lets Work Together Button",
      type: "link",
      group: "letsWorkTogether",
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: "seo.seoTitle",
      subtitle: "seo.seoDescription",
    },
  },
});
