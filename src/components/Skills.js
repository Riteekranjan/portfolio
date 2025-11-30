import React, { useRef, useState } from 'react' 
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faNodeJs,faReact, faHtml5, faCss3, faJs, faCode,faCuttlefish , faLaravel,SiNextdotjs  } from '@fortawesome/free-brands-svg-icons';
import CustomHook from './CustomHook';
import { faC, faJ } from '@fortawesome/free-solid-svg-icons';




function Skills() {
  const divs = useRef([]);
  const scrollTab = useRef();
  CustomHook(scrollTab, divs);
const [listSkills] = useState([
  {
    name: 'c',
    des: 'A powerful low-level programming language that helps me understand memory management, pointers, and system-level programming. I use C to build efficient, optimized, and performance-focused applications.',
    icon: faCuttlefish
  },
  {
    name: 'c++',
    des: 'An object-oriented and high-performance language used for building complex applications. My skills include working with OOP concepts, STL, and writing clean, reusable, and scalable code',
    icon: faCuttlefish
  },
  {
    name: 'java',
    des: 'A versatile, object-oriented language widely used for web, desktop, and mobile development. I use Java to build structured applications with strong emphasis on reliability, security, and clean architecture.',
    icon: faJ
  },
  {
    name: 'HTML',
    des: 'The foundational language of the web used to structure content and build the layout of web pages. I use semantic HTML to ensure clean, accessible, and SEO-friendly designs.',
    icon: faHtml5
  },
  {
    name: 'CSS',
    des: 'A styling language that brings life to web pages. I use CSS to design modern, responsive, and visually appealing interfaces with animations, layouts, and smooth user experiences.',
    icon: faCss3
  },
  {
    name: 'Javascript',
    des: 'A dynamic scripting language used to make web pages interactive and intelligent. I use JavaScript to build responsive UI components, handle events, and create smooth, real-time functionalities.',
    icon: faJs
  },
  {
    name: 'ReactJs',
    des: 'A powerful frontend library used to build fast, component-based, and interactive user interfaces. I use React to create reusable components, manage state efficiently, and develop modern single-page applications.',
    icon: faReact
  },
  {
    name: 'Nextjs',
    des: ' A server-side JavaScript runtime for building fast, scalable backend systems. I use Node.js to handle APIs, real-time communication, and server logic with efficient, event-driven architecture.',
    icon: faNodeJs
  }

  
]);
  return (
    <section className='skills' ref={scrollTab}>
       <div className="title" ref={(el) => el && divs.current.push(el)}>
        This is my Skills
       </div>
       <div className="des" ref={(el) => el && divs.current.push(el)}>
        {/* 20 */}
        I am equipped with a strong and diverse technical skillset that enables me to build modern, responsive, and user-focused web applications. My expertise spans both frontend and backend development, allowing me to create complete, end-to-end solutions. I have hands-on experience with designing clean interfaces, writing efficient code, and developing scalable applications using industry-standard tools and technologies.
       </div>
       <div className="list">
        {
          listSkills.map((value, key) => (
            <div className={'item '} key={key} ref={(el) => el && divs.current.push(el)}>
              <FontAwesomeIcon icon={value.icon} />
              <h3>{ value.name }</h3>
              <div className="des">{value.des}</div>
            </div>
          ))
        }
      </div>
    </section>
  )
}

export default Skills

