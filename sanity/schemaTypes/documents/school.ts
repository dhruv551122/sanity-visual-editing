import {SanityImageAssetReference} from "@/sanity.types";
import {Building} from "lucide-react";
import {defineField, defineType} from "sanity";

export const school = defineType({
  name: "school",
  title: "School",
  type: "document",
  icon: Building,
  groups: [
    {name: "seo", title: "SEO"},
    {name: "heroBanner", title: "Hero Banner"},
    {name: "upcomingCourses", title: "Upcoming Courses"},
    {name: "schoolInfo", title: "School Info"},
    {name: "welcome", title: "Welcome"},
    {name: "certifiedAndLicensed", title: "Certified And Licensed"},
    {name: "ourCoreCourse", title: "Our Core Course"},
    {name: "fullCourseCatalog", title: "Full Course Catalog"},
    {name: "leadership", title: "Leadership"},
    {name: "ourCommitment", title: "Our Commitment"},
    {name: "licenseManagementAndSupport", title: "License Management And Support"},
    {name: "readyToJoin", title: "Ready To Join"},
    {name: "courseCategories", title: "Course Categories"},
  ],
  fields: [
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
      validation: (Rule) => Rule.required(),
    }),
    //herobanner
    defineField({
      name: "heroBannerlogo",
      title: "Hero Banner Logo",
      type: "image",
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
      name: "heroBannerDescription",
      title: "Hero Banner Description",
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
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      group: "heroBanner",
      options: {
        source: "seo.seoTitle",
      },
      validation: (Rule) => Rule.required(),
    }),
    //upcoming courses
    defineField({
      name: "upcomingItemsList",
      title: "Upcoming Items List",
      type: "array",
      of: [
        {
          name: "upcomingItem",
          title: "Upcoming Item",
          type: "object",
          fields: [
            defineField({
              name: "upcomingCourseTitle",
              title: "Upcoming Course Title",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "upcomingCourseButton",
              title: "Upcoming Course Button",
              type: "link",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "upcomingCourseList",
              title: "Upcoming Course List",
              type: "array",
              of: [
                {
                  type: "reference",
                  name: "courseItem",
                  to: [
                    {type: "courseDetail", name: "courseDetail"},
                    {type: "externalCourseDetail", name: "externalCourseDetail"},
                    {type: "webinarDetail", name: "webinarDetail"},
                  ],
                },
              ],
              validation: (Rule) => Rule.required(),
            }),
          ],
        },
      ],
      group: "upcomingCourses",
      validation: (Rule) => Rule.required(),
    }),
    //school info
    defineField({
      name: "schoolName",
      title: "School Name",
      type: "string",
      group: "schoolInfo",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "schoolColor",
      title: "School Color",
      type: "color",
      group: "schoolInfo",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "schoolInfoTitle",
      title: "School Info Title",
      type: "blockContent",
      group: "schoolInfo",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "schoolInfoSubtitle",
      title: "School Info Subtitle",
      type: "blockContent",
      group: "schoolInfo",
    }),
    defineField({
      name: "schoolInfoDescription",
      title: "School Info Description",
      type: "blockContent",
      group: "schoolInfo",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "schoolInfoImage",
      title: "School Info Image",
      type: "image",
      group: "schoolInfo",
      validation: (Rule) => Rule.required(),
      options: {
        hotspot: true,
      },
    }),
    //welcome
    defineField({
      name: "welcomeHeading",
      title: "Welcome Heading",
      type: "string",
      group: "welcome",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "welcomeContent",
      title: "Welcome Content",
      type: "blockContent",
      group: "welcome",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "welcomeImage",
      title: "Welcome Image",
      type: "image",
      group: "welcome",
      validation: (Rule) => Rule.required(),
      options: {
        hotspot: true,
      },
    }),
    //certified and licensed
    defineField({
      name: "certifiedAndLicensedSection",
      title: "Certified And Licensed Section",
      type: "object",
      group: "certifiedAndLicensed",
      validation: (Rule) => Rule.required(),
      fields: [
        defineField({
          name: "certifiedAndLicensedSectionShow",
          title: "Certified And Licensed Section Show",
          type: "boolean",
          initialValue: true,
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "certifiedAndLicensedHeading",
          title: "Certified And Licensed Heading",
          type: "string",
          hidden: ({parent}) => !parent?.certifiedAndLicensedSectionShow,
          validation: (Rule) =>
            Rule.custom((value, {parent}) => {
              const certifiedAndLicensedSectionShow = (
                parent as {certifiedAndLicensedSectionShow?: boolean}
              )?.certifiedAndLicensedSectionShow as boolean;
              if (certifiedAndLicensedSectionShow && !value) {
                return "Certified And Licensed heading is required when the Certified And Licensed section is shown";
              }
              return true;
            }),
        }),
        defineField({
          name: "certifiedAndLicensedTitle",
          title: "Certified And Licensed Title",
          type: "blockContent",
          hidden: ({parent}) => !parent?.certifiedAndLicensedSectionShow,
          validation: (Rule) =>
            Rule.custom((value, {parent}) => {
              const certifiedAndLicensedSectionShow = (
                parent as {certifiedAndLicensedSectionShow?: boolean}
              )?.certifiedAndLicensedSectionShow as boolean;
              if (certifiedAndLicensedSectionShow && !value) {
                return "Certified And Licensed title is required when the Certified And Licensed section is shown";
              }
              return true;
            }),
        }),
        defineField({
          name: "certifiedAndLicensedDescription",
          title: "Certified And Licensed Description",
          type: "blockContent",
          hidden: ({parent}) => !parent?.certifiedAndLicensedSectionShow,
          validation: (Rule) =>
            Rule.custom((value, {parent}) => {
              const certifiedAndLicensedSectionShow = (
                parent as {certifiedAndLicensedSectionShow?: boolean}
              )?.certifiedAndLicensedSectionShow as boolean;
              if (certifiedAndLicensedSectionShow && !value) {
                return "Certified And Licensed description is required when the Certified And Licensed section is shown";
              }
              return true;
            }),
        }),
        defineField({
          name: "certifiedAndLicensedBackgroundImage",
          title: "Certified And Licensed Background Image",
          type: "image",
          hidden: ({parent}) => !parent?.certifiedAndLicensedSectionShow,
          validation: (Rule) =>
            Rule.custom((value, {parent}) => {
              const certifiedAndLicensedSectionShow = (
                parent as {certifiedAndLicensedSectionShow?: boolean}
              )?.certifiedAndLicensedSectionShow as boolean;
              if (certifiedAndLicensedSectionShow && !value) {
                return "Certified And Licensed background image is required when the Certified And Licensed section is shown";
              }
              return true;
            }),
          options: {
            hotspot: true,
          },
        }),
        defineField({
          name: "certifiedAndLicensedLogoList",
          title: "Certified And Licensed Logo List",
          type: "array",
          hidden: ({parent}) => !parent?.certifiedAndLicensedSectionShow,
          validation: (Rule) =>
            Rule.custom((value, {parent}) => {
              const certifiedAndLicensedSectionShow = (
                parent as {certifiedAndLicensedSectionShow?: boolean}
              )?.certifiedAndLicensedSectionShow as boolean;

              if (certifiedAndLicensedSectionShow && !value) {
                return "Certified And Licensed logo list is required when the Certified And Licensed section is shown";
              }
              return true;
            }),
          of: [
            {
              name: "certifiedAndLicensedLogo",
              title: "Certified And Licensed Logo",
              type: "image",
              validation: (Rule) =>
                Rule.custom((value, {document}) => {
                  const certifiedAndLicensedSectionShow = (
                    document?.certifiedAndLicensedSection as {
                      certifiedAndLicensedSectionShow?: boolean;
                    }
                  )?.certifiedAndLicensedSectionShow as boolean;

                  if (
                    certifiedAndLicensedSectionShow &&
                    !(value as {asset?: SanityImageAssetReference})?.asset
                  ) {
                    return "Certified And Licensed logo is required when the Certified And Licensed section is shown";
                  }
                  return true;
                }),
              options: {
                hotspot: true,
              },
            },
          ],
        }),
      ],
    }),
    // our core course
    defineField({
      name: "ourCoreCourseHeading",
      title: "Our Core Course Heading",
      type: "string",
      group: "ourCoreCourse",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "ourCoreCourseContent",
      title: "Our Core Course Content",
      type: "blockContent",
      group: "ourCoreCourse",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "ourCoreCourseImage",
      title: "Our Core Course Image",
      type: "image",
      group: "ourCoreCourse",
      validation: (Rule) => Rule.required(),
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: "ourCoreCourseButton",
      title: "Our Core Course Button",
      type: "link",
      group: "ourCoreCourse",
      validation: (Rule) => Rule.required(),
    }),
    // full course catalog
    defineField({
      name: "fullCourseCatalogHeading",
      title: "Full Course Catalog Heading",
      type: "string",
      group: "fullCourseCatalog",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "fullCourseCatalogContent",
      title: "Full Course Catalog Content",
      type: "blockContent",
      group: "fullCourseCatalog",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "fullCourseCatalogBackgroundImage",
      title: "Full Course Catalog Background Image",
      type: "image",
      group: "fullCourseCatalog",
      validation: (Rule) => Rule.required(),
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: "fullCourseCatalogButton",
      title: "Full Course Catalog Button",
      type: "link",
      group: "fullCourseCatalog",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "fullCourseCatalogImageList",
      title: "Full Course Catalog Image List",
      type: "array",
      of: [
        {
          name: "fullCourseCatalogImage",
          title: "Full Course Catalog Image",
          type: "object",
          fields: [
            defineField({
              name: "fullCourseCatalogImage",
              title: "Full Course Catalog Image",
              type: "image",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "fullCourseCatalogImageTitle",
              title: "Full Course Catalog Image Title",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
          ],
        },
      ],
      group: "fullCourseCatalog",
      validation: (Rule) => Rule.required(),
    }),
    // leadership
    defineField({
      name: "leadershipHeading",
      title: "Leadership Heading",
      type: "string",
      group: "leadership",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "leadershipContent",
      title: "Leadership Content",
      type: "blockContent",
      group: "leadership",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "leadershipButton",
      title: "Leadership Button",
      type: "link",
      group: "leadership",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "leadershipImage",
      title: "Leadership Image",
      type: "image",
      group: "leadership",
      validation: (Rule) => Rule.required(),
      options: {
        hotspot: true,
      },
    }),
    // our commitment
    defineField({
      name: "ourCommitmentHeading",
      title: "Our Commitment Heading",
      type: "string",
      group: "ourCommitment",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "ourCommitmentContent",
      title: "Our Commitment Content",
      type: "blockContent",
      group: "ourCommitment",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "ourCommitmentBackgroundImage",
      title: "Our Commitment Background Image",
      type: "image",
      group: "ourCommitment",
      validation: (Rule) => Rule.required(),
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: "ourCommitmentImage",
      title: "Our Commitment Image",
      type: "image",
      group: "ourCommitment",
      validation: (Rule) => Rule.required(),
      options: {
        hotspot: true,
      },
    }),
    // license management and support
    defineField({
      name: "licenseManagementAndSupportHeading",
      title: "License Management And Support Heading",
      type: "string",
      group: "licenseManagementAndSupport",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "licenseManagementAndSupportContent",
      title: "License Management And Support Content",
      type: "blockContent",
      group: "licenseManagementAndSupport",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "licenseManagementAndSupportButton",
      title: "License Management And Support Button",
      type: "link",
      group: "licenseManagementAndSupport",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "licenseManagementAndSupportImage",
      title: "License Management And Support Image",
      type: "image",
      group: "licenseManagementAndSupport",
      validation: (Rule) => Rule.required(),
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: "licenseManagementAndSupportBackgroundImage",
      title: "License Management And Support Background Image",
      type: "image",
      group: "licenseManagementAndSupport",
      validation: (Rule) => Rule.required(),
      options: {
        hotspot: true,
      },
    }),
    // ready to join
    defineField({
      name: "readyToJoinContent",
      title: "Ready To Join Content",
      type: "blockContent",
      group: "readyToJoin",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "readyToJoinButton",
      title: "Ready To Join Button",
      type: "link",
      group: "readyToJoin",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "readyToJoinBackgroundImage",
      title: "Ready To Join Background Image",
      type: "image",
      group: "readyToJoin",
      validation: (Rule) => Rule.required(),
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: "readyToJoinRightContent",
      title: "Ready To Join Right Content",
      type: "blockContent",
      group: "readyToJoin",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "readyToJoinRightButton",
      title: "Ready To Join Right Button",
      type: "link",
      group: "readyToJoin",
      validation: (Rule) => Rule.required(),
    }),
    // course categories
    defineField({
      name: "courseCategoriesList",
      title: "Course Categories List",
      type: "array",
      group: "courseCategories",
      validation: (Rule) => Rule.required(),
      of: [
        {
          name: "courseCategory",
          title: "Course Category",
          type: "object",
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
            defineField({
              name: "categorySublist",
              title: "Category Sublist",
              type: "array",
              of: [
                {
                  name: "categorySubitem",
                  title: "Category Subitem",
                  type: "object",
                  fields: [
                    defineField({
                      name: "subitemName",
                      title: "Subitem Name",
                      type: "string",
                      validation: (Rule) => Rule.required(),
                    }),
                    defineField({
                      name: "subitemContent",
                      title: "Subitem Content",
                      type: "blockContent",
                      validation: (Rule) => Rule.required(),
                    }),
                    defineField({
                      name: "courseList",
                      title: "Course List",
                      type: "array",
                      of: [
                        {
                          name: "courseItem",
                          title: "Course Item",
                          type: "reference",
                          to: [
                            {type: "courseDetail", name: "courseDetail"},
                            {type: "externalCourseDetail", name: "externalCourseDetail"},
                          ],
                        },
                      ],
                    }),
                  ],
                },
              ],
              validation: (Rule) => Rule.required(),
            }),
          ],
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: "schoolName",
      media: "heroBannerlogo",
    },
  },
});
