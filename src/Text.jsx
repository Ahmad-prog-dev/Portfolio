import React, { useState, useEffect } from 'react'

const Text = () => {
    let text = ["Hi' I am Ahmad","Hi' I am Ahmad","Hi' I am Ahmad"];
    let [curren, setCurren] = useState("");
    let [end, setEnd] = useState(true);
    let [forward, setForward] = useState(true);
    let [index, setIndex] = useState(0);
    useEffect(() => {
      let inter = setInterval(() => {
        setCurren(text[index].substring(0, end));
        if(forward){
            setEnd((prev)=>prev+1)
        }else{
            setEnd((prev)=>prev-1)
        }
        if(end > text[index].length+10){
            setForward(false)
        }
        if(end < 2.1){
            setForward(true);
            setIndex((prev)=>prev&text.length)
        }
      }, 100);
      return ()=>clearInterval(inter)
    }, [end, forward, index, text])
    
  return (
   <div className='transition ease duration-300 '>{curren}</div>
  )
}

export default Text