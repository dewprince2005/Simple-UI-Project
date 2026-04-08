import React from 'react'
import Section1 from './components/Section1/Section1.jsx'
import Section2 from './components/Section2/Section2.jsx'
const App = () => {
  const users = [
    {img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHdvbWVuJTIwbWFuYWdlcnxlbnwwfHwwfHx8MA%3D%3D',
     intro: 'A disciplined individual who consistently meets deadlines, collaborates with teams, and adapts quickly to evolving corporate environments',
     color: 'royalblue',
     tag:'Satisfied'
    },
    { 
      img: 'https://plus.unsplash.com/premium_photo-1661760280810-e5d85cd073b6?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d29tZW4lMjBtYW5hZ2VyfGVufDB8fDB8fHww',
     intro: 'A goal-oriented employee focused on delivering quality results while maintaining professionalism, communication, and strong organizational skills in daily tasks.',
     color:'lightseagreen',
     tag: 'Underserved'
    },
    {
      img: 'https://plus.unsplash.com/premium_photo-1661572983828-36967b55fd2f?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHdvbWVuJTIwbWFuYWdlcnxlbnwwfHwwfHx8MA%3D%3D',
     intro: 'A reliable team member who balances productivity, accountability, and innovation while contributing to overall business growth and company objectives.',
     color: 'orange',
     tag: 'Underbanked'
    },
    {
      img: 'https://plus.unsplash.com/premium_photo-1661630621969-6d9faac03f9f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D',
     intro: 'A proactive professional who takes initiative, solves problems efficiently, and continuously improves skills to stay relevant in a competitive workplace.',
     color: 'pink',
     tag: 'Underbanked'
    },
    {
      img: 'https://images.unsplash.com/photo-1600275669439-14e40452d20b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D',
     intro: 'A detail-focused worker who ensures accuracy, follows company processes, and supports team success through consistent effort and clear communication.',
     color: 'black',
     tag: 'Underbanked'
    },
    {
      img: 'https://images.unsplash.com/photo-1587614298171-a223667e51c2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D',
     intro: 'A motivated individual who manages time effectively, handles responsibilities responsibly, and strives for excellence within structured organizational systems.',
     color: 'violet',
     tag: 'Underbanked'
    }
  ]
  return (
    
    <div >
        <Section1 users={users}/>
        <Section2/>
     
    </div>
  )
}

export default App
