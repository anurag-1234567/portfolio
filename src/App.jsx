
import './App.css'
import React from 'react'
import { Link } from 'react-router-dom'
import Container from './Container'
function App() {


  return (
    <>
    <div>
   


    <div style={{display:"flex",textAlign:"center",justifyContent:"center",boxShadow:"black 2px 3px 4px",marginTop:"2px",gap:"15px",height:"40px",paddingTop:"10px"
    }}>

    <div className='font-bold'> <a href="#profile">ABOUT ME</a></div>
    <div className='font-bold'> <a href="#education">EDUCATION</a></div>
    <div className='font-bold'> <a href="#skills">SKILLS</a></div>
    <div className='font-bold'> <a href="#projects">PROJECTS</a></div>
    <div className='font-bold'> <a href="#contact">CONTACT</a></div>
    </div>
<div style={{paddingTop:"20px", background:"linear-gradient(to right, #3a3a3aff, #707172ff)",borderRadius:"30px",padding:"20px",marginTop:"20px",color:"white"}} id='profile' >
  {/* <h1 className='font-bold' style={{textAlign:"center",fontSize:"50px"}}> ABOUT ME</h1> */}
  <h1 id='profile' style={{textAlign:"center"}} className='font-bold text-3xl'>Hi, I'm Anurag N K</h1>
  <p style={{padding:"100px",fontSize:"35px"}}>I’m a passionate <span className='font-bold'> MERN Stack Developer</span> skilled in building dynamic, responsive, and user-focused web applications. I specialize in working with MongoDB, Express.js, React, and Node.js to create seamless full-stack solutions from front-end interfaces to powerful back-end systems.
  </p><p style={{padding:"100px",paddingTop:"0px",fontSize:"35px"}}> I enjoy solving real-world problems through clean code, scalable architectures, and intuitive UI/UX. Always eager to learn and innovate, I’m committed to delivering high-quality web experiences that make an impact.</p>
</div>


<div id='education' style={{paddingTop:"20px", background:"linear-gradient(to right, #3a3a3aff, #707172ff)",borderRadius:"30px",padding:"20px",marginTop:"20px",color:"white"}} >
<h1 id='profile' style={{textAlign:"center"}} className='font-bold text-3xl'>EDUCATION</h1>
<div style={{padding:"100px",fontSize:"35px",color:"white",borderRadius:"30px", background:"linear-gradient(to left, #3a3a3aff, #707172ff)",paddingTop:"20px",marginTop:"100px"}} >
<h1 className='font-bold' style={{textAlign:"center"}}>Nehru College of Engineering and Research Centre</h1>
<p style={{textAlign:"center"}}> I have completed Bachelor of Technology in Computer Science and Engineering</p>
<p style={{textAlign:"center"}}>2023 - 2025</p>

</div>

</div>


    </div>
    <div style={{padding:"100px",fontSize:"35px",color:"white",borderRadius:"30px", background:"linear-gradient(to left, #3a3a3aff, #707172ff)",marginTop:"40px"}}  >
   
    <h1 className='font-bold' style={{textAlign:"center",fontSize:"50px"}} id='skills'>SKILLS</h1>
    

    <div style={{boxShadow:"black 2px 4px 8px",borderRadius:"5px", width:"50%",margin:"auto",marginTop:"30px",padding:"20px"}} >

      <div style={{boxShadow:"black 2px 4px 8px",borderRadius:"5px", width:"50%",margin:"auto",marginTop:"30px",padding:"20px"}} >
    <img src="https://fiverr-res.cloudinary.com/images/t_main1,q_auto,f_auto,q_auto,f_auto/gigs/228998866/original/f3df3a528702f8b3282ac2d09fa0096d97d744e4/do-c-cpp-programming-projects.png" alt="" />
    </div>
      <div style={{boxShadow:"black 2px 4px 8px",borderRadius:"5px", width:"50%",margin:"auto",marginTop:"30px",padding:"20px"}} >
    <img src="https://miro.medium.com/v2/resize:fit:1358/0*UwtRNSkGuEW3E81M.png" alt="" />
    </div>
      <div style={{boxShadow:"black 2px 4px 8px",borderRadius:"5px", width:"50%",margin:"auto",marginTop:"30px",padding:"20px"}} >
    <img src="https://logodix.com/logo/470322.png" alt="" />
    </div>
      <div style={{boxShadow:"black 2px 4px 8px",borderRadius:"5px", width:"50%",margin:"auto",marginTop:"30px",padding:"20px"}} >
    <img src="https://tse3.mm.bing.net/th/id/OIP.ALEiMvuR7IQDglvydYZSQgHaE8?rs=1&pid=ImgDetMain&o=7&rm=3" alt="" />
    </div>
    </div>


    </div>
    
<div id='projects' style={{paddingTop:"20px", background:"linear-gradient(to right, #3a3a3aff, #707172ff)",borderRadius:"30px",padding:"20px",marginTop:"20px",color:"white"}} >
<h1 id='profile' style={{textAlign:"center"}} className='font-bold text-3xl'>PROJECTS</h1>
<h1 className='font-bold'></h1>
<p style={{textAlign:"center",padding:"50px",fontSize:"25px"}}>
  <h1 className='font-bold'>
 PROJECT 1 : Human Psychology Detection System
 </h1> <br />

A system that uses AI and machine learning to analyze human facial expressions, voice tone, or text patterns to understand emotions such as stress, anger, sadness, or happiness. It can help in areas like mental health monitoring, security checks, interviews, or customer service by providing real-time emotional insights.
</p>


<h1 className='font-bold'></h1>
<p style={{textAlign:"center",padding:"50px",fontSize:"25px"}}>
  <h1 className='font-bold'>
PROJECT 2 : Police Assistant System
 </h1> <br />

A digital system that helps both police and the public. The public can register complaints online, and the system automatically identifies the nearest available police officers and sends alerts for immediate action. Higher authorities are notified if the response is delayed. It ensures faster crime response, better coordination, and improved accountability.
</p>

<h1 className='font-bold'></h1>
<p style={{textAlign:"center",padding:"50px",fontSize:"25px"}}>
  <h1 className='font-bold'>
PROJECT 3 : Wild Animal Monitoring System
 </h1> <br />

A smart surveillance system used in forest or rural areas to track wild animal movement. Sensors or cameras detect animals and send instant alerts to forest officers or local residents. This helps prevent human–wildlife conflicts, protects endangered animals, and allows real-time monitoring of animal activity
</p>


</div>


<div  id='contact' style={{paddingTop:"20px", background:"linear-gradient(to right, #3a3a3aff, #707172ff)",borderRadius:"30px",padding:"100px",marginTop:"20px",color:"white",textAlign:"center",marginBottom:"100px",paddingBottom:"100px"}} >
<h1 id='profile' style={{textAlign:"center"}} className='font-bold text-3xl'>CONTACT</h1>
<p style={{textAlign:"center",padding:"50px",fontSize:"25px"}}></p>
Name: Anurag N K <br />
Email: anuragnk@example.com <br />
Phone: +123 456 7890 <br />
LinkedIn: linkedin.com/in/anuragnk <br />
GitHub: github.com/anuragnk <br />  

</div>
   
    </>
  )
}

export default App

