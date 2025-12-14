import React from 'react'
import {Bookmark} from 'lucide-react'

const card = (props) => {
  return (
    <div className='mainn'>
    
        <div className='container'>

       <div class='top'>
        <img src={props.logo} alt="" />
        <button>
          Save <Bookmark size={30} />
        </button>
        
       </div>
       <div class='mid'>
        <div class='title'>
        <h2>{props.company}</h2> 
        <h6>{props.date}</h6>

        
        </div>
        <h3>{props.post}</h3>

        <div className='lower'>
            <div className='l1'>
                <p>{props.tag1}</p>
                
            </div>
            <div className='l2'>
                <p>{props.tag2}</p>
                
            </div>
        </div>
        <br />
        <hr />
       </div>
       
       <div class='bottom'>
       
        <div className='bb'>
            
        <h3>${props.pay}/hr</h3>
        <button className='b'>Apply Now</button>
        </div>

        <p className='pp'>{props.location}</p>




       </div>
       </div>
       </div>
      
    
  )
}

export default card
