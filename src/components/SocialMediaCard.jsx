import React from 'react'
import { FaFacebook, FaCaretUp, FaCaretDown, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa'
// import NumberFlow from '@number-flow/react';

const Card = (props) => {
  return (
    <div className='Card-Container-items' style= {{borderTop: `4px solid ${props.borderColor}`}}>
       <div className='icon-container'>
        <props.icon style= {{color: `${props.iconColor}`}} />
       <span className='handle'>{props.handle}</span>
       </div>
     <div>
       <h1>{props.num}</h1>
      <p className='description'>{props.description}</p>
     </div>
      <div className='icon-container'>
      <props.icon2 style= {{color: props.icon2Color ? props.icon2Color: '#28796f'}} />
      <span className='date' style= {{color: `${props.dateColor}`}} >{props.date}</span>
      </div>
    </div>
  )
}
const SocialMediaCard = () => {
  return (
    <div className='Card-Container'>
    <Card  icon = {FaFacebook}
           handle = '@nathanf'
           num='1987'
           description='FOLLOWERS' 
           icon2 = {FaCaretUp}
             date='12 Today'
             borderColor = '#3b5598'
             iconColor=  '#3b5598'
             className = 'facebook-card'
           />
           <Card icon = {FaTwitter}
                 handle = '@nathanf'
                 num='1044'
                 description='FOLLOWERS'
                 icon2 = {FaCaretUp}
                 date='99 Today'
                 borderColor = '#00acee'
                 iconColor= '#00acee'
                 className = 'twitter-card'

           />
           <Card icon = {FaInstagram}
                 handle = '@realnathanf'
                 num = '11k'
                 description = 'FOLLOWERS'
                 icon2 = {FaCaretUp}
                 date = '1099 Today'
                 borderColor= '#e1306c'
                  iconColor='#e1306c'
                 className = 'instagram-card'

           />
           <Card icon = {FaYoutube}
                  handle = 'Nathan F.'
                  num = '8239'
                  description = 'SUBSCRIBERS'
                  icon2 = {FaCaretDown}
                  date ='114 Today'
                  borderColor = '#ff0000'
                  iconColor ='#ff0000'
                  icon2Color = '#a33949'
                  dateColor = '#a33949'
                  className = 'youtube-card'

           />
        </div>
  )
}
export default SocialMediaCard