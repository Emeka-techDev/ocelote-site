import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

function App() {

	return (
		<div className='flex justify-center items-center w-full'>
			<nav className='flex justify-between w-[1200px] mt-5 bg-black'>
				<div>
					<img src="https://ocelotgroup.org/_next/static/media/ocelot_logo.ca0992e6.png" alt="" />
				</div>

				<div className='flex justify-between items-center gap-10 mr-10 text-white'>
					<div className='font-semibold text-2xl font-Montserrat hover:text-blue-400'>About us</div>
					<div  className='font-semibold text-2xl font-Montserrat  hover:text-blue-500'>Service</div>
					<div  className='font-semibold text-2xl font-Montserrat  hover:text-blue-500'>Projects</div>
					<div  className='font-semibold text-2xl font-Montserrat  hover:text-blue-500'>Contacts</div>
				</div>
			</nav>
		</div>
	)
}

export default App
