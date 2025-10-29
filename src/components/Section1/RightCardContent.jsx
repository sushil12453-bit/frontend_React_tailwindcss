import React from 'react'

const RightCardContent = (props) => {
  return (
        <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between'>
          <h2 className='bg-yellow-800 flex justify-between text-white items-center rounded-full  h-10 w-10 text-xl font-semibold flex justify-center items -center'>{props.id+1}</h2>
          <div>
            <p className='text-lg mb-14 text-white  leading-relaxed '>Lorem ipsum dolor amet, consectetur adipisicing elitNecessitatibus vel laboriosam rerumdolorem molestiae temporibus?</p>
            <div className='flex justify-between  '>
              <button className='bg-gray-800 text-white font-medium px-6 py-2 rounded-full '>{props.tag}</button>
              <button className='bg-gray-800 text-white font-medium px-3 py-2 rounded-full'><i className="ri-arrow-right-long-line"></i></button>
            </div>
          </div>
       </div>
  )
}

export default RightCardContent