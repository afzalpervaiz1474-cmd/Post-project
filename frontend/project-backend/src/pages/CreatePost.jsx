import React from 'react'
import axios from 'axios'


const CreatePost = () => {

 const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    try {
      const response = await axios.post('http://localhost:3000/posts', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      console.log('Post created:', response.data);
    } catch (error) {
      console.error('Error creating post:', error);
    }
  }

  return (
    <section className='create-post'>   

      <h1>Create Post</h1>

     <form onSubmit={handleSubmit} encType="multipart/form-data">
        
        <inpu t type="file " name="image" accept="image/*" />
         <input type="text" name="caption"  placeholder = "Enter caption" required/>
         <button type="submit">Submit</button>

      </form>
    </section>
  )
}

export default CreatePost