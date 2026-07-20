
import React, { useState , useEffect} from "react";
import axios from "axios"
const Feed = () => {

  const [posts, setPosts] = useState([
    {
      id: "1",
      image:"https://ik.imagekit.io/z3tfkttfa/image_yD26v84kw.jpg",
      caption: "Beautiful Scenery",
    },
  ]);


useEffect(() => {
    axios.get("http://localhost:3000/posts")

      .then((response) => {

        setPosts(response.data);

        setPosts(response.data.posts);

      })
      .catch((error) => {

        console.error("Error fetching posts:", error);

      });

},[])

return (
  <section className="c-majors">
    {posts.length > 0 ? (
      posts.map((post) => (
        <div key={post.id} className="card-box">
          <img src={post.image} alt={post.caption} />
          <p>{post.caption}</p>
        </div>
      ))
    ) : (
      <p>No Posts Available</p>
    )}
  </section>
);
}

export default Feed;