import React, { useState, useRef } from 'react' 
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPersonCircleQuestion, faEarthAmericas,faLink } from '@fortawesome/free-solid-svg-icons';
import CustomHook from './CustomHook';

function Projects() {
const [listProjects] = useState([
  {
    name: 'Project Real-time chating in website',
    des: 'It provides real-time communication between users with a clean, responsive interface. The frontend is built with React and styled using HTML & CSS, while the backend uses Node.js with Socket.io to enable instant message delivery without page refresh.',
    mission: 'Front-end Developer,Back-end Developer, system analysis and design',
    language: 'HTML5, CSS3, React JS, SockerIO,NodeJs',
      Link:'https://github.com/Riteekranjan/chat-app',
    images: '/project1.PNG'
  },
  {
    name: 'Fast & Reliable Courier Delivery Platform',
    des: 'This Courier Service Website is a modern and efficient delivery platform designed to simplify parcel booking and shipment tracking. The website features real-time live tracking, allowing users to monitor their parcels at every stage of the delivery process',
    mission: 'Front-end Developer,Back-end Developer',
    language: 'HTML5, CSS3, JavaScript, React JS,nextJS,MongoDB',
      Link:'https://github.com/Riteekranjan/currier-website',
    images: '/project2.PNG'
  },
  {
    name: 'To-Do List website',
    des: 'This To-Do Application is a simple and efficient task-management tool designed to help users organize their daily activities. It allows users to add, edit, delete, and mark tasks as completed, ensuring a smooth and productive workflow.',
    mission: 'Front-end, Back-end Developer',
    language: 'HTML5, CSS3, React JS, nexJS,MongoDB',
    Link:'https://github.com/Riteekranjan/To-Do-List',
    images: '/project3.PNG'
  },

]);
const divs = useRef([]);
const scrollTab = useRef();
CustomHook(scrollTab, divs);
  return (
    <section className='projects' ref={scrollTab}>
       <div className="title" ref={(el) => el && divs.current.push(el)}>
        This is my Projects
       </div>
       <div className="des" ref={(el) => el && divs.current.push(el)}>
        {/* 20 */}
        Making projects bridges theory and practice, forcing you to solve real-world constraints and understand user needs through practical, hands-on development
       </div>
       <div className="list">
        {
          listProjects.map((value, key) => (
            <div className='item' key={key} ref={(el) => el && divs.current.push(el)}>
              <div className="images">
                <img src={value.images} alt="" />
              </div>
              <div className="content">
                <h3>{value.name}</h3>
                <div className="des">{value.des}</div>
                <div className="mission">
                    <div><FontAwesomeIcon icon={faPersonCircleQuestion} /></div>
                    <div>
                        <h4>Mission</h4>
                        <div className="des">{value.mission}</div>
                    </div>
                </div>
                <div className="mission">
                    <div><FontAwesomeIcon icon={faEarthAmericas} /></div>
                    <div>
                        <h4>Languages</h4>
                        <div className="des">{value.language}</div>
                    </div>
                   <div className="mission">


<div><FontAwesomeIcon icon={faLink} /></div>
<div>
  <h4>Link</h4>
  <div className="des">
    <a
      href="https://github.com/Riteekranjan/To-Do-List"
      target="_blank"
      rel="noreferrer"
    >
      {value.Link}
    </a>
  </div>
</div>
</div>

                </div>
              </div>
            </div>
          ))
        }
       </div>
    </section>
  )
}
export default Projects
