
import './App.css'

function App() {
  

  return (
    
    <div className='container'>
      <div className='card'>


        <div className='profile-img'>
          <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="" />
        </div>


        <h2>FastName <br />LastName</h2>
        <p className='role'>SEO Expert</p>


        <div className='content'>
          <div>
            <h2>Following</h2>
            <p>1K</p>
          </div>
          <div>
            <h2>Followers</h2>
            <p>8K</p>
          </div>
          <div>
            <h2>Posts</h2>
            <p>500</p>
          </div>
        </div>


        <div className='button'>
           <button className='send'>Send Messages</button>
           <button className='request'>Follow Request</button>
        </div>
      </div>
    </div>
     
  )
}

export default App
