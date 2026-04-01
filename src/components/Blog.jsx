import { useState } from 'react'

const BlogList = ({ blogs, handleLike, user, handleRemove }) => {
  const [showFull, setShowFull] = useState(null)

  if (blogs.length === 0) {
    return <p>No blogs to show</p>
  }

  return (
  <section>
    <ul>
    {
      blogs
        .sort((a, b) => b.likes - a.likes)
        .map(blog => {
          console.log('Blog List display blog',blog)

          return (
        <li key={blog.id}>
          <Blog
            className='blog-short'
            blog={blog}
            handleLike={handleLike}
            user={user}
            handleRemove={handleRemove}
            showFull={showFull}
            setShowFull={setShowFull}
          />
        </li>)}
      )
    }
    </ul>
  </section>
)}

const Blog = ({ blog, handleLike, user, handleRemove, showFull, setShowFull }) => {

  const blogStyle = {
    paddingTop: 10,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5
  }

  const addNewLike = () => {
    const updatedBlog = {
      ...blog,
      likes: blog.likes + 1
    }
    handleLike(updatedBlog)
  }

  const removeBlog = () => {
    if (window.confirm(`Remove blog ${blog.title} by ${blog.author}?`)) {
      handleRemove(blog)
    }
  }

  return (
    <div className='blog-card' style={blogStyle}>
      { showFull === blog.id
        ?
          <>
            <p>{blog.title}
              <button onClick={() => setShowFull(null)}>
                {'Hide'}
              </button>
            </p>
            <p>{blog.author}</p>
            <p>{blog.url}</p>
            <p>{blog.likes} likes
              <button onClick={addNewLike}>Like</button>
            </p>
            <p>Added by {blog.username.name}</p>
            { user.username === blog.username.username &&
              <button
                onClick = { removeBlog}
              >Remove</button>
            }
          </>
        :
          <p>{blog.title} {blog.author}
            <button onClick={() => setShowFull(blog.id)}>
              {'Show'}
            </button>
          </p>
      }
    </div>
  )

}
  
export { Blog, BlogList }