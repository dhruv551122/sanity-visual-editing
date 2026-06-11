import type {StructureResolver} from 'sanity/structure'
import { File } from 'lucide-react'

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem().title('Home')
      .icon(File)
      .child(S.document().schemaType('home').documentId('home')),
      S.listItem().title('About Us')
      .icon(File)
      .child(S.document().schemaType('aboutUs').documentId('aboutUs')),
      S.documentTypeListItem('school').title('School'),
      S.documentTypeListItem('courseDetail').title('Course Detail'),
      S.documentTypeListItem('courseCategory').title('Course Category'),
      S.documentTypeListItem('webinarDetail').title('Webinar Detail'),
      S.documentTypeListItem('externalCourseDetail').title('External Course'),
      S.documentTypeListItem('emailTemplateDetail').title('Email Template'),
    ])
