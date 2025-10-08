import React from 'react'
import ProjectCard from './ProjectCard'
import AppleImg from '../assets/apple.jpg'
import Family from '../assets/family.jpg'
import Two from '../assets/two.jpg'
import Todo from '../assets/todo.jpg'
import Weather from '../assets/weather.jpg'
import Weath from "../assets/weathImg.jpg";
const Project = () => {
  return (
    <div id='Projects' className='p-10 md:p-24 text-white '>
        <h1 className='text-2xl md:text-4xl text-white font-bold'>Projects</h1>
        <div className="py-12 px-8 flex flex-wrap gap-5">
          <ProjectCard title='Apple Vision Clone ' main='This website created in Html Css, Js also using some SVGs' img={AppleImg} link='https://github.com/Ahmad-prog-dev/Apple-vision-clone'/>
          <ProjectCard title='Two Good Co ' main='This website created in Html Css, Js' img={Two} link='https://github.com/Ahmad-prog-dev/Two-Good-co' demo='https://ahmad-prog-dev.github.io/Two-Good-co/'/>
          <ProjectCard title='Family Golf' main='This website created in Html Css, Js and some animations in it.' img={Family} link='https://github.com/Ahmad-prog-dev/Family-Golf' demo='https://ahmad-prog-dev.github.io/Family-Golf/'/>
          <ProjectCard title='Todo List' main='This website created in React Js with Add, Delete, Edit Features' img={Todo} link='https://github.com/Ahmad-prog-dev/Todo-List-React'/>
          <ProjectCard title='Weather App' main='This Website created in React Js with APIs Integration to get the data' img={Weather} link='https://github.com/Ahmad-prog-dev/WeatherApp'/>
          <ProjectCard title='Weather App Javascript' main='This Website created in Javascript using APIs' img={Weath} link='https://github.com/Ahmad-prog-dev/Weather-App-Javascript' demo='https://weatjs.netlify.app/'/>
        </div>
    </div>
  )
}

export default Project