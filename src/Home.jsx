import React, { useEffect, useState } from 'react'
import axios from 'axios'
import MeetingCard from './components/MeetingCard'

function Home() {
    let url='https://client-development-707d8-default-rtdb.asia-southeast1.firebasedatabase.app/'
    let [data,setData]=useState([])
    
    useEffect(()=>{
      axios.get(`${url}input.json`).then((res)=>{
         let arr=[]
         for(let keys in res.data){
           
            let {title,time,desc,date}=res.data[keys]
          
            let details={
                title,time,date,desc
            }
            arr.push(details)
         
         }
     setData(arr)
      })


    },[data])
  return (
    <div className='w-[80%] mt-5 mx-auto flex justify-between flex-wrap gap-2 items-center '>
      {
          data.length>0 ? data.map((item)=><MeetingCard title={item.title} desc={item.desc} time={item.time} date={item.date}/> ): <div className='w-full h-screen flex justify-center font-bold text-2xl '><h1>"No meetings yet. Add your first meeting!" </h1></div>
      }
      

      
   </div>
  )
}

export default Home
