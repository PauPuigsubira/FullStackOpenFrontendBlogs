import React from 'react'
import { useState } from 'react'
import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BlogForm from './BlogForm'

describe('BlogForm Component', () => {
  const handleSubmit = jest.fn()
  const formTitle = 'Test New Blog Entry'
  const mockFunction = () => { null }
  let container

  beforeEach(() => {
    container = render(
      <BlogForm
        formTitle={formTitle}
        handleSubmit={handleSubmit}
        //setNoVisible={mockFunction}
      />
    ).container
  })

  test('New Entry Click calls handleSubmit with right values', async () => {
    const newBlog = {
      title: 'Testing like a psycho',
      author: 'Me Myself',
      url: 'http://hopethisurlnotexist.com'
    }

    const inputTitle = screen.getByPlaceholderText('Name of the blog')
    const inputAuthor = screen.getByPlaceholderText('Author of the blog')
    const inputUrl = screen.getByPlaceholderText("blog's URL")
    const button = container.querySelector('button')

    const user = userEvent.setup()

    await user.type(inputTitle, newBlog.title)
    await user.type(inputAuthor, newBlog.author)
    await user.type(inputUrl, newBlog.url)
    await user.click(button)
    console.debug(handleSubmit.mock.calls)
    expect(handleSubmit.mock.calls).toHaveLength(1)
    expect(handleSubmit.mock.calls[0][0].title).toBe(newBlog.title)
    expect(handleSubmit.mock.calls[0][0].author).toBe(newBlog.author)
    expect(handleSubmit.mock.calls[0][0].url).toBe(newBlog.url)
  })
})
