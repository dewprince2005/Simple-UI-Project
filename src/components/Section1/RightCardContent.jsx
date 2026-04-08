import React from 'react'
import {MoveRight} from 'lucide-react'
const RightCardContent = (props) => {
  return (
    <div className="absolute top-0 left-0 p-5 flex flex-col justify-between h-full w-full">
            <h2 className="h-12 w-12 text-xl font-semibold flex justify-center items-center bg-amber-50 rounded-full">{props.id+1}</h2>
            <div>
              <p className="text-shadow-2xs text-xl leading-relaxed text-white mb-14">{props.intro}</p>
              <div className='flex justify-between'>
                <button style={{backgroundColor: props.color}} className="bg-blue-600 text-white font-semibold px-4 py-3 rounded-full">{props.tag}</button>
                <button className="bg-blue-600 text-white font-semibold px-4 py-3 rounded-full"><MoveRight /></button>
              </div>    
            </div>
    </div>
  )
}

export default RightCardContent
