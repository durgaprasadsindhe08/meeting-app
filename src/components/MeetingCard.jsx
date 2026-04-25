import React from 'react'
import { CiStar } from "react-icons/ci";
  import { useSelector,useDispatch } from 'react-redux'
  import {addToImportantMeetings} from '../redux/meetingSlice'
function MeetingCard({title,date,time,desc}) {
  let  changingDate=new Date(date)
  let dispatch=useDispatch()
let {items}=useSelector((state)=>state.important)
  return (
    <div className='w-65  mx-auto shadow-xl  rounded-xl border border-neutral-200 py-5 px-3'>
<div className='flex items-center justify-between'>
       <h1 className='font-bold text-xl my-2 '>{title}</h1>
          <button onClick={()=>dispatch(addToImportantMeetings(title))} className="hover:text-red-600 text-xl "> <CiStar/> </button>
</div>
     <p className='text-sm my-1'>{desc}</p>
     <p className='text-sm font-bold text-blue-600 my-1'>{ changingDate=='Invalid Date' ? <span>please mention date</span>:changingDate.toLocaleDateString()}</p>
     <p className='text-sm font-semibold my-1'>({time})</p>
    </div>
  )
}

export default MeetingCard
