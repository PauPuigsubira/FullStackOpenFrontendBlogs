import { useState } from 'react'

const BlogForm = ({
  formTitle,
  handleSubmit,
  setNoVisible
}) => {
  const [blogName, setBlogName] = useState('')
  const [blogAuthor, setBlogAuthor] = useState('')
  const [blogURL, setBlogURL] = useState('')

  const newEntry = async (event) => {
    event.preventDefault()

    const newBlog = {
      title: blogName,
      author: blogAuthor,
      url: blogURL
    }

    await handleSubmit(newBlog)

    setBlogName('')
    setBlogAuthor('')
    setBlogURL('')
    setNoVisible()
  }

  return (
    <form onSubmit={newEntry} aria-label='new-blog-form' className='user-card'>
      <h2>{formTitle}</h2>
      <fieldset>
        <legend>Blog Entry Data</legend>
        <label>
          Title:
          <input
            type="text"
            className='width-200'
            placeholder="Name of the blog"
            value={blogName}
            onChange={({ target }) => setBlogName(target.value)}
          />
        </label>
        <label>
          Author:
          <input
            type="text"
            className='width-200'
            placeholder="Author of the blog"
            value={blogAuthor}
            onChange={({ target }) => setBlogAuthor(target.value)}
          />
        </label>
        <label>
          URL:
          <input
            type="text"
            className='width-200'
            placeholder="blog's URL"
            value={blogURL}
            onChange={({ target }) => setBlogURL(target.value)}
          />
        </label>
      </fieldset>
      <button>Add New Blog</button>
    </form>
  )
}

export default BlogForm