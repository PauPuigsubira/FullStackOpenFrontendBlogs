import { useState, useEffect } from 'react'
import { BlogList } from './components/Blog'
import BlogForm from './components/BlogForm'
import Login from './components/Login'
import Notification from './components/Notification'
import blogService from './services/blogs'
import loginService from './services/login'

import './styles/index.css'
import Toggable from './components/Togglable'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [reload, setReload] = useState(false)
  const [userMessage, setUserMessage] = useState(null)
  const [userStyleMessage, setUserStyleMessage] = useState('success')

  const newBlogEntryLabels = {
    open: 'Add new Blog Entry',
    close: 'Close New Blog Form'
  }

  const showMessage = (message, styleMessage = 'success') => {
    console.log('function showMessageCalled',message,styleMessage)
    setUserMessage(message)
    setUserStyleMessage(styleMessage)

    setTimeout(() => {
      setUserMessage(null)
    }, 5000)
  }

  const handleLogin = async (event) => {
    event.preventDefault()

    try {
      const user = await loginService.login({ username, password })
      window.localStorage.setItem(
        'loggedBlogsApi',
        JSON.stringify(user)
      )
      blogService.setToken(user.token)
      setUser(user)
      setUsername('')
      setPassword('')
      showMessage(`Welcome ${user.name}`, 'success')
    } catch (e) {
      showMessage(e.message,'error')
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBlogsApi')
    setUser(null)
    setUsername('')
    setPassword('')
    showMessage('Hope see you soon!', 'success')
  }

  const handleNewEntry = async (newBlog) => {
    const response = await blogService.addBlog(newBlog)

    switch (response.status) {
      case 201:
        showMessage(`New blog added "${response.title}"`)
        setReload(!reload)
        break
      default:
        showMessage(response.error,'error')
    }
  }

  const handleLike = async (updatedBlog) => {
    const response = await blogService.updateBlog(updatedBlog)

    switch (response.status) {
      case 200:
        showMessage(`New like added to Blog "${response.title}"`)
        setReload(!reload)
        break
      default:
        showMessage(response.error,'error')
    }
  }

  const handleRemove = async (blog) => {
    const response = await blogService.removeBlog(blog)

    switch (response.status) {
      case 204:
        showMessage(`Blog "${blog.title}" removed successfully`)
        setReload(!reload)
        break
      default:
        showMessage(response.error,'error')
    }
  }

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedBlogsApi')
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON)
      blogService.setToken(user.token)
      setUser(user)
    }
  }, [])

  useEffect(() => {
    if (user) {
      blogService.getAll().then(blogs =>
        setBlogs( blogs )
      )
    }
            console.log('Use Effect blog list received',blogs)

  }, [user,reload])

  return (
    <div>
      <Notification
        message={userMessage}
        styleMessage={userStyleMessage}
      />
      {
        user
        ?
          <>
            <h2>blogs</h2>
            <p>{user.name} logged in</p>
            <button onClick={handleLogout}>Logout</button>
            <Toggable
              btnLabel={newBlogEntryLabels}
            >
              <BlogForm
                formTitle="Add new Entry"
            //blogName={blogName}
            //setBlogName={setBlogName}
            //blogAuthor={blogAuthor}
            //setBlogAuthor={setBlogAuthor}
            //blogURL={blogURL}
            //setBlogURL={setBlogURL}
                handleSubmit={handleNewEntry}
              />
            </Toggable>
            <BlogList
              blogs={blogs}
              handleLike={handleLike}
              handleRemove={handleRemove}
              user={user}
              />
            {/*
              blogs.map(blog =>
              <Blog key={blog.id} blog={blog} />
            )*/}
          </>
        : <Login
            username = {username}
            setUsername = {setUsername}
            password = {password}
            setPassword = {setPassword}
            handleSubmit={handleLogin}
          />
      }

    </div>
  )
}

export default App
