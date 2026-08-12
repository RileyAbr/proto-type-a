import { MarkdownComponentLibrary } from '@/components/markdown-components/MarkdownComponentLibrary'
import { MDXRemote } from 'next-mdx-remote-client/rsc'

export default async function MarkdownSample() {
  const markdownSampleSource = `# Heading 1
    ## Heading 2
    ### Heading 3
    #### Heading 4
    ##### Heading 5
    ###### Heading 6

    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque at blandit leo. Mauris sit amet mollis lacus. Praesent congue tincidunt dui a laoreet. Nullam pellentesque egestas dapibus. Donec porttitor quam id diam eleifend hendrerit. Nullam sollicitudin eros ut viverra sollicitudin. Suspendisse sodales odio odio, aliquet elementum erat facilisis quis. In venenatis augue sed lacus mollis, a imperdiet lacus rhoncus. Donec finibus feugiat justo vitae maximus. Etiam euismod dolor posuere mauris pharetra, fermentum molestie velit finibus. In eget dui viverra, varius ante vitae, fermentum odio. Nam auctor et nibh sagittis sollicitudin. Nullam fringilla, felis eu pellentesque commodo, diam turpis bibendum nunc, nec lobortis purus diam ut massa. Proin ligula mi, luctus eget vulputate at, ornare vel quam. Fusce sodales nisi sed aliquam convallis. Phasellus non tincidunt ipsum.

    [https://rileyabrahamson.com/](https://rileyabrahamson.com/)

    **Bold Text**

    _Italic Text_

    Unordered List
    - An Item
    - Another Item
    - Yet Another Item
        - A list inside a list?
        - Absolutely bonkers

    Ordered List
    1. Item A
    2. Item B
    3. Item C
        1. You can't possible nest lists again
        2. Oh no

    \`Code Snippet\`

    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque at blandit leo. Mauris sit amet mollis lacus. Praesent congue tincidunt dui a laoreet. \`Lorem ipsum\` dolor sit amet, \`consectetur adipiscing\` elit. Pellentesque at blandit leo. Mauris sit amet mollis lacus. Praesent congue tincidunt dui a laoreet.

    This is a snippet with a <del>Strikethrough Text</del>

    Horizontal Rule
    
    ---

    
    \`\`\` 
    function helloWorld {
        console.log("Hello world!");
    }  

    helloWorld();
    \`\`\`

    > \"Imagine that this is a really meaningful quote\"
    >  
    >  Woah

    `

  return (
    <div>
      <MDXRemote
        source={markdownSampleSource}
        components={MarkdownComponentLibrary}
        options={{
          mdxOptions: {},
        }}
      />
    </div>
  )
}
