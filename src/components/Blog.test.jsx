import React from 'react'
import { useState } from 'react'
import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Blog, BlogList } from './Blog'

const blog = {
  id: '6991f2cbfa33ca19d7e5d46e',
  title: 'Mock Blog title',
  author: 'Info blogger',
  url: 'http://mockblogurl.com',
  likes: 3,
  user: { username: 'username'}
}

const blogs = [blog]

describe('Blog Component', () => {
  const handleLike = jest.fn()
  
  let container
  
  beforeEach(() => {
    container = render(
      <BlogList
        blogs={blogs}
        user={{username: 'username'}}
        handleLike={handleLike}
      />
    ).container
  })

  test('Shows blog title and author but no URL no Likes', () => {
    render(
      <Blog
        blog={blog}
      />
    )

    const title = screen.queryByText(blog.title)
    const author = screen.queryByText(blog.author)
    const url = screen.queryByText(blog.url)
    const likes = screen.queryByText(blog.likes)

    expect(title).toBeDefined()
    expect(author).toBeDefined()
    expect(url).toBeNull()
    expect(likes).toBeNull()
  })

  test('After click Show Button url and Likes are shown', async () => {
    const user = userEvent.setup()
    let button = container.querySelector('button')

    let title = screen.queryByText(blog.title)
    let author = screen.queryByText(blog.author)
    let url = screen.queryByText(blog.url)
    let likes = screen.queryByText(blog.likes)

    expect(title).toBeDefined()
    expect(author).toBeDefined()
    expect(url).toBeNull()
    expect(likes).toBeNull()

    await user.click(button)
    
    title = screen.queryByText(blog.title)
    author = screen.queryByText(blog.author)
    url = screen.queryByText(blog.url)
    likes = screen.queryByText(blog.likes)

    expect(title).toBeDefined()
    expect(author).toBeDefined()
    expect(url).toBeDefined()
    expect(likes).toBeDefined()
  })

  test('After two clicks Button url and Likes are not shown', async () => {
    const user = userEvent.setup()

    let button = container.querySelector('button')
    await user.click(button) 
    button = container.querySelector('button')
    await user.click(button)
    screen.debug(container)

    const title = screen.queryByText(blog.title)
    const author = screen.queryByText(blog.author)
    const url = screen.queryByText(blog.url)
    const likes = screen.queryByText(blog.likes)

    expect(title).toBeDefined()
    expect(author).toBeDefined()
    expect(url).toBeNull()
    expect(likes).toBeNull()
  })

  test('Click the like button twice and the method is called twice', async () => {
    const user = userEvent.setup()

    let button = container.querySelector('button')
    await user.click(button)

    const buttons = container.querySelectorAll('button')
    buttons.forEach((buttonItem) => {
      if (buttonItem.innerHTML === 'Like') {
        console.log(buttonItem.innerHTML)
        button = buttonItem
      }
    })
    
    await user.click(button)
    await user.click(button)

    expect(handleLike.mock.calls).toHaveLength(2)
  })
})