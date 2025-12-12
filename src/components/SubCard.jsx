import React from 'react'
import { FaFacebook, FaCaretUp, FaCaretDown, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa'

const Card = (props) => {
  return (
    <div className='Card-Container-items'>
      <div className='sub-icon-container'>
        <h3>{props.title}</h3>
        <props.icon style={{color: `${props.iconColor}`}} />
      </div>
      <div className='num-container'>
        <p>{props.bigNum}</p>
        <div className='percentage'>
        <props.icon2 style={{color: `${props.icon2Color}`}} />
        <p style={{color: `${props.numColor}`}}>{props.smallNum}</p>
        </div>
      </div>
    </div>
  )
}

const SubCard = () => {
  return (
    <div className='SubCard'>
      <h2>Overview-Today</h2>
    <div className='Card-Container sub-card'>
        <Card title= 'Page Views' 
              icon = {FaFacebook} 
                bigNum= '87'
                smallNum= '3%'
                icon2= {FaCaretUp}
                iconColor= '#3b5598'
                icon2Color= '#28796f'
                numColor= '#28796f'
              />
          <Card title= 'Likes'
                 icon = {FaFacebook}
                 bigNum= '52'
                 smallNum= '2%'
                 icon2= {FaCaretDown}
                 iconColor ='#3b5598'
                 icon2Color= '#a33949'
                 numColor= '#a33949'
                 />  
           <Card title= 'Likes'
                 icon = {FaInstagram}
                 bigNum= '5462'
                 smallNum= '2257%'
                 icon2= {FaCaretUp}
                 iconColor = '#e1306c'
                 numColor = '#28796f'
                 icon2Color = '#28796f'
                 /> 
          <Card title= 'Profile Views'
                       icon = {FaInstagram}
                       bigNum= '52k'
                       smallNum= '1375%'
                       icon2= {FaCaretUp}
                       iconColor = '#e1306c'
                       numColor = '#28796f'
                       icon2Color = '#28796f'
                       />
            <Card title= 'Retweets'
                  icon = {FaTwitter}
                  bigNum= '117'
                  smallNum= '303%'
                  icon2= {FaCaretUp}
                  iconColor= '#00acee'
                  numColor= '#28796f'
                  icon2Color= '#28796f'
                  />  
            <Card title='Likes'
                  icon = {FaTwitter} 
                  bigNum= '507'
                  smallNum= '553%'
                  icon2= {FaCaretUp}
                  iconColor='#00acee'
                  numColor= '#28796f'
                  icon2Color= '#28796f'
                  />     
            <Card title= 'Likes'
                  icon = {FaYoutube}
                  bigNum= '107'
                  smallNum= '198%'
                  icon2= {FaCaretDown}
                  iconColor= '#ff0000'
                  numColor= '#a33949' 
                  icon2Color= '#a33949'
                  />
            <Card title= 'Total Views'
                   icon = {FaYoutube}
                   bigNum= '1407'
                   smallNum= '12%'
                   icon2= {FaCaretDown}
                   iconColor= '#ff0000'
                   icon2Color= '#a33949'
                   numColor= '#a33949'
                   />
    </div>
    </div>
  )
}

export default SubCard