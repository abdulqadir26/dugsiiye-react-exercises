const Header = () => {
  return <h1>Welcome to Faatix Digital</h1>

}

const Footer = () => {
  return <footer>&copy; 2024 Faatix Digital. All rights reserved.</footer>
}

const Post = () => {
  return (
    <div>
      <h2>My First Blog Post</h2>
      <p>This is the content of my first blog post. I'm excited to share my thoughts and experiences with you!</p>
    </div>
  )
}

const Blog = () => {
  return (
    <div>
      <Header />
      <main>
        <Post />
      </main>
      <Footer />
    </div>
  )
}

export default Blog
