import React from 'react'

const Button = ({text,bgcolor="red",border,color,onClick,width,marginTop}) => {
  return (
    <div>
      <button 
      onClick={onClick}
      style={
        {
            color:color,
            backgroundColor:bgcolor,
            border:border,
            padding:"15px",
            borderRadius:"10px",
            cursor:"pointer",
            width:width,
            fontWeight:"bold",
            marginTop:marginTop,
          
            
          }
        
      }>{text}</button>
    </div>
  )
}

export default Button
