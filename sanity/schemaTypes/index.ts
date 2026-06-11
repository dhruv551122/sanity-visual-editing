import { type SchemaTypeDefinition } from 'sanity'
import blockContent from './object/blockContent'
import link from './object/link'
import seo from './object/seo'
import { home } from './documents/home'
import { aboutUs } from './documents/about-us'
import { school } from './documents/school'
import { courseDetail } from './documents/courses/courseDetail'
import { courseCategory } from './documents/courses/courseCategory'
import { webinarDetail } from './documents/webinar/webinarDetail'
import { externalCourseDetail } from './documents/externalCourse/externalCourseDetail'
import { emailTemplateDetail } from './documents/emailTemplate/emailTemplateDetail'
export const schema: { types: SchemaTypeDefinition[] } = {
  types: [home, aboutUs, blockContent, link, seo, school, courseDetail, courseCategory, webinarDetail, externalCourseDetail, emailTemplateDetail],
}
