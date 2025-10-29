import React from 'react'
import Section1 from './components/Section1/Section1'


const App = () => {


  const users = [
    {
      img:'https://i.pinimg.com/736x/70/3e/d4/703ed44465936bb1d61a6160c66c6603.jpg', 
      intro:'',
      tag: 'Satisfied'
    },
    {
      img:'https://i.pinimg.com/736x/cc/63/0f/cc630f35218e05fdfecca23b18b3712f.jpg', 
      intro:'',
      tag: 'Underserved'
    },
    {
      img:'https://i.pinimg.com/736x/7a/23/7b/7a237bc86402be05000345a90d14ac16.jpg', 
      intro:'',
      tag: 'Underbanked'
    },
    {
      img:'https://i.pinimg.com/736x/70/3e/d4/703ed44465936bb1d61a6160c66c6603.jpg', 
      intro:'',
      tag: 'Satisshed'
    },
    {
      img:'https://i.pinimg.com/736x/cc/63/0f/cc630f35218e05fdfecca23b18b3712f.jpg', 
      intro:'',
      tag: 'Underground'
    },
    {
      img:'https://i.pinimg.com/736x/7a/23/7b/7a237bc86402be05000345a90d14ac16.jpg', 
      intro:'',
      tag: 'Underchange'
    }
  ]

  return (
    <div>
      <Section1 users={users} />
    
    </div>
  )
}

export default App