const { createClient } = require('contentful-management');
require('dotenv').config({ path: '.env.local' });

const client = createClient({
  accessToken: process.env.CONTENTFUL_MANAGEMENT_TOKEN,
});

const SPACE_ID = process.env.CONTENTFUL_SPACE_ID;

async function setupContentful() {
  try {
    console.log('🚀 Setting up Contentful CMS...');
    
    const space = await client.getSpace(SPACE_ID);
    const environment = await space.getEnvironment('master');

    // Create content types
    await createBlogPostContentType(environment);
    await createProjectContentType(environment);
    await createAboutContentType(environment);
    await createHeroContentType(environment);

    console.log('✅ Content types created successfully!');
    
    // Create sample content
    await createSampleContent(environment);
    
    console.log('✅ Sample content created successfully!');
    console.log('🎉 Contentful setup completed!');
    
  } catch (error) {
    console.error('❌ Error setting up Contentful:', error);
  }
}

async function createBlogPostContentType(environment) {
  const contentType = {
    name: 'Blog Post',
    id: 'blogPost',
    description: 'Blog post content type',
    displayField: 'title',
    fields: [
      {
        id: 'title',
        name: 'Title',
        type: 'Text',
        required: true,
        validations: [{ size: { max: 100 } }],
      },
      {
        id: 'slug',
        name: 'Slug',
        type: 'Text',
        required: true,
        validations: [{ unique: true }],
      },
      {
        id: 'excerpt',
        name: 'Excerpt',
        type: 'Text',
        required: true,
        validations: [{ size: { max: 200 } }],
      },
      {
        id: 'content',
        name: 'Content',
        type: 'RichText',
        required: true,
      },
      {
        id: 'featuredImage',
        name: 'Featured Image',
        type: 'Asset',
        required: false,
        validations: [{ linkMimetypeGroup: ['image'] }],
      },
      {
        id: 'tags',
        name: 'Tags',
        type: 'Array',
        items: {
          type: 'Symbol',
          validations: [{ size: { max: 20 } }],
        },
      },
      {
        id: 'author',
        name: 'Author',
        type: 'Text',
        required: false,
      },
    ],
  };

  try {
    await environment.createContentTypeWithId('blogPost', contentType);
    console.log('✅ Blog Post content type created');
  } catch (error) {
    if (error.name === 'VersionMismatch') {
      console.log('ℹ️ Blog Post content type already exists');
    } else {
      throw error;
    }
  }
}

async function createProjectContentType(environment) {
  const contentType = {
    name: 'Project',
    id: 'project',
    description: 'Project showcase content type',
    displayField: 'title',
    fields: [
      {
        id: 'title',
        name: 'Title',
        type: 'Text',
        required: true,
        validations: [{ size: { max: 100 } }],
      },
      {
        id: 'slug',
        name: 'Slug',
        type: 'Text',
        required: true,
        validations: [{ unique: true }],
      },
      {
        id: 'description',
        name: 'Description',
        type: 'Text',
        required: true,
        validations: [{ size: { max: 500 } }],
      },
      {
        id: 'featuredImage',
        name: 'Featured Image',
        type: 'Asset',
        required: false,
        validations: [{ linkMimetypeGroup: ['image'] }],
      },
      {
        id: 'technologies',
        name: 'Technologies',
        type: 'Array',
        items: {
          type: 'Symbol',
          validations: [{ size: { max: 20 } }],
        },
      },
      {
        id: 'githubUrl',
        name: 'GitHub URL',
        type: 'Text',
        required: false,
        validations: [{ regexp: { pattern: '^https://github\\.com/' } }],
      },
      {
        id: 'liveUrl',
        name: 'Live URL',
        type: 'Text',
        required: false,
        validations: [{ regexp: { pattern: '^https://' } }],
      },
      {
        id: 'featured',
        name: 'Featured',
        type: 'Boolean',
        required: false,
      },
      {
        id: 'category',
        name: 'Category',
        type: 'Symbol',
        required: false,
        validations: [
          {
            in: ['Web Development', 'Mobile Development', 'Data Science', 'DevOps', 'Other'],
          },
        ],
      },
    ],
  };

  try {
    await environment.createContentTypeWithId('project', contentType);
    console.log('✅ Project content type created');
  } catch (error) {
    if (error.name === 'VersionMismatch') {
      console.log('ℹ️ Project content type already exists');
    } else {
      throw error;
    }
  }
}

async function createAboutContentType(environment) {
  const contentType = {
    name: 'About',
    id: 'about',
    description: 'About section content type',
    displayField: 'title',
    fields: [
      {
        id: 'title',
        name: 'Title',
        type: 'Text',
        required: true,
      },
      {
        id: 'content',
        name: 'Content',
        type: 'RichText',
        required: true,
      },
      {
        id: 'skills',
        name: 'Skills',
        type: 'Array',
        items: {
          type: 'Symbol',
        },
      },
      {
        id: 'experience',
        name: 'Experience',
        type: 'Array',
        items: {
          type: 'Object',
          validations: [
            {
              linkContentType: ['experience'],
            },
          ],
        },
      },
      {
        id: 'education',
        name: 'Education',
        type: 'Array',
        items: {
          type: 'Object',
          validations: [
            {
              linkContentType: ['education'],
            },
          ],
        },
      },
    ],
  };

  try {
    await environment.createContentTypeWithId('about', contentType);
    console.log('✅ About content type created');
  } catch (error) {
    if (error.name === 'VersionMismatch') {
      console.log('ℹ️ About content type already exists');
    } else {
      throw error;
    }
  }
}

async function createHeroContentType(environment) {
  const contentType = {
    name: 'Hero',
    id: 'hero',
    description: 'Hero section content type',
    displayField: 'title',
    fields: [
      {
        id: 'title',
        name: 'Title',
        type: 'Text',
        required: true,
      },
      {
        id: 'subtitle',
        name: 'Subtitle',
        type: 'Text',
        required: true,
      },
      {
        id: 'description',
        name: 'Description',
        type: 'Text',
        required: true,
      },
      {
        id: 'ctaText',
        name: 'CTA Text',
        type: 'Text',
        required: true,
      },
      {
        id: 'ctaLink',
        name: 'CTA Link',
        type: 'Text',
        required: true,
      },
      {
        id: 'backgroundImage',
        name: 'Background Image',
        type: 'Asset',
        required: false,
        validations: [{ linkMimetypeGroup: ['image'] }],
      },
    ],
  };

  try {
    await environment.createContentTypeWithId('hero', contentType);
    console.log('✅ Hero content type created');
  } catch (error) {
    if (error.name === 'VersionMismatch') {
      console.log('ℹ️ Hero content type already exists');
    } else {
      throw error;
    }
  }
}

async function createSampleContent(environment) {
  // Create sample blog post
  const blogPost = {
    fields: {
      title: {
        'en-US': 'Getting Started with Flutter Development',
      },
      slug: {
        'en-US': 'getting-started-with-flutter',
      },
      excerpt: {
        'en-US': 'Learn the basics of Flutter development and build your first mobile app with this comprehensive guide.',
      },
      content: {
        'en-US': {
          data: {},
          content: [
            {
              data: {},
              content: [
                {
                  data: {},
                  marks: [],
                  value: 'Flutter is Google\'s UI toolkit for building beautiful, natively compiled applications for mobile, web, and desktop from a single codebase.',
                  nodeType: 'text',
                },
              ],
              nodeType: 'paragraph',
            },
          ],
          nodeType: 'document',
        },
      },
      tags: {
        'en-US': ['Flutter', 'Mobile Development', 'Dart'],
      },
      author: {
        'en-US': 'Buğra Çetinkaya',
      },
    },
  };

  try {
    await environment.createEntryWithId('blogPost', 'sample-blog-post', blogPost);
    console.log('✅ Sample blog post created');
  } catch (error) {
    if (error.name === 'VersionMismatch') {
      console.log('ℹ️ Sample blog post already exists');
    } else {
      throw error;
    }
  }

  // Create sample project
  const project = {
    fields: {
      title: {
        'en-US': 'Hocam Connect',
      },
      slug: {
        'en-US': 'hocam-connect',
      },
      description: {
        'en-US': 'A student-focused social media app built with Flutter. Features include real-time messaging, event organization, and academic collaboration tools.',
      },
      technologies: {
        'en-US': ['Flutter', 'Firebase', 'Mobile Development'],
      },
      githubUrl: {
        'en-US': 'https://github.com/bugractnky/hocam-connect',
      },
      featured: {
        'en-US': true,
      },
      category: {
        'en-US': 'Mobile Development',
      },
    },
  };

  try {
    await environment.createEntryWithId('project', 'sample-project', project);
    console.log('✅ Sample project created');
  } catch (error) {
    if (error.name === 'VersionMismatch') {
      console.log('ℹ️ Sample project already exists');
    } else {
      throw error;
    }
  }
}

// Run the setup
setupContentful(); 