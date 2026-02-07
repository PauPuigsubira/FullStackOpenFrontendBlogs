import axios from 'axios'
const baseUrl = '/api/blogs'

let token
const setToken = (newToken) => {
  token = `Bearer ${newToken}`
}

const getAll = () => {
  const request = axios.get(baseUrl)
  return request.then(response => response.data)
}

const addBlog = async (data) => {
  const config = {
    headers: { Authorization: token }
  }
  
  try {
    const request = await axios.post(baseUrl, data, config)
    console.log(request.status)
    return { status: request.status, title: request.data.title }
  } catch (e) {
    const errorMessage = e.status === 400 ? e.response.data.error : e.response.data.match(/<pre>([^<]+)/)[1]
    console.log('Error ', errorMessage)
    return { 
      status: e.status, 
      error: errorMessage
    }
  }
}

const updateBlog = async (data) => {
  const config = {
    headers: { Authorization: token }
  }
  
  try {
    const request = await axios.put(`${baseUrl}/${data.id}`, data, config)
    console.log(request.status)
    return { status: request.status, title: request.data.title }
  } catch (e) {
    const errorMessage = e.status === 400 ? e.response.data.error : e.response.data.match(/<pre>([^<]+)/)[1]
    console.log('Error ', errorMessage)
    return { 
      status: e.status, 
      error: errorMessage
    }
  }
}

const removeBlog = async (data) => {
  const config = {
    headers: { Authorization: token }
  }
  
  try {
    const request = await axios.delete(`${baseUrl}/${data.id}`, config)
    console.log(request.status)
    return { status: request.status }
  } catch (e) {
    const errorMessage = e.status === 400 ? e.response.data.error : e.response.data.match(/<pre>([^<]+)/)[1]
    console.log('Error ', errorMessage)
    return { 
      status: e.status, 
      error: errorMessage
    }
  }
}

export default { setToken, getAll, addBlog, updateBlog, removeBlog }