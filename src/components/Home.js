import React, { useRef } from 'react' 
import CustomHook from './CustomHook';
function Home() {
const scrollTab = useRef();
CustomHook(scrollTab);

return (
    <section ref={scrollTab} className='home'>
        <div className="content">
            <div className="name">
                MY NAME IS <span>Riteek Ranjan</span>
            </div>
            <div className="des">
                {/* 30 */}
                Dedicated computer science student with a strong passion for technology and a drive to innovate. always eager to learn new skills and grab opportunities to enhance my knowledge and skill in the ever-evolving field of computer science.
            </div>
            
            <a href="/democv.pdf" target="_blank" rel="noopener noreferrer" className='animation active '>
                Download My CV
            </a>
        </div>
        <div className="avatar">
            <div className="card">
                <img src="/avatar.jpg" alt="" />
                <div className="info">
                    <div>Developer/Coder</div>
                    <div>Riteek Ranjan</div>
                    <div>01/2003</div>
                    <div>Male</div>
                </div>
            </div>
        </div>
    </section>
    )
}

export default Home
