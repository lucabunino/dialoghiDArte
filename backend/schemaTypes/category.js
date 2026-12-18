import {FilterIcon} from '@sanity/icons/Filter'

export default {
  name: 'category',
  title: 'Categoria',
  type: 'document',
  icon: FilterIcon,
  fields: [
    {
      name: 'title',
      title: 'Titolo',
      type: 'string',
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      validation: (Rule) => Rule.required(),
      options: {
        source: 'title',
        maxLength: 96,
      },
    },
  ],
};