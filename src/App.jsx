import { useState } from 'react';
import './App.css'


function App() {
  
  const [selected, setSelected] = useState('employer');

  return (
    <>
      {/* Navigation Bar */}
      <div data-theme="light">
        <div className="navbar bg-white max-w-[1600px] mx-auto">
          <div className="navbar-start">
            <div className="dropdown">
              <div tabIndex="0" role="button" className="btn btn-ghost lg:hidden">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
                </svg>
              </div>
            </div>
            <img src='src/img/Logo.png' width='150' />
          </div>
          <div className="navbar-end">
            <a className="btn bg-[#00A7F8] text-white rounded-box gap-2">Join the waitlist</a>
          </div>
        </div>
        {/* Jumbotron */}
        <div className="hero mt-6">
          <div className="hero-content text-center">
            <div className="">

              {/* Custom Toggle */}
              <div className="flex items-center justify-center mb-12 mt-6">
                <div className="relative inline-flex items-center rounded-full p-1 w-64 h-12 cursor-pointer bg-white  shadow-md ">

                {/* Active Background */}
                <div
                  className="absolute top-1 w-1/2 h-10 rounded-full transition-all duration-300 ease-in-out
                            border border-[#75A9C2] bg-[#c3ecff]/30 shadow-[inset_0_0.5px_4px_rgba(117,169,194,1)]"
                  style={{
                    left: selected === 'employer' ? '0' : '50%',
                  }}
                ></div>


                  {/* Radio Inputs */}
                  <input
                    type="radio"
                    name="user-type"
                    id="employer"
                    className="sr-only"
                    checked={selected === 'employer'}
                    onChange={() => setSelected('employer')}
                  />
                  <input
                    type="radio"
                    name="user-type"
                    id="talent"
                    className="sr-only"
                    checked={selected === 'talent'}
                    onChange={() => setSelected('talent')}
                  />

                  {/* Labels */}
                 <label
                    htmlFor="employer"
                    className={`relative z-10 w-1/2 flex justify-center items-center text-sm transition-colors duration-300 px-4 py-2 cursor-pointer font-inter text-[rgba(0,50,75,1)]`}
                  >
                    {selected === 'employer' && (
                      <span
                        className="mr-2 w-3 h-3 rounded-full shadow-[0_3px_4px_0_rgba(0,54,80,0.25)]"
                        style={{
                          background: "linear-gradient(180deg, #EFFAFF 0.48%, #D7F2FF 17.79%, #0078B2 100%)",
                        }}
                      ></span>
                    )}
                    Employer 
                  </label>
                  <label
                    htmlFor="talent"
                    className="relative z-10 w-1/2 flex justify-center items-center text-sm transition-colors duration-300 px-4 py-2 cursor-pointer"
                  >
                    {selected === 'talent' && (
                      <span
                        className="mr-2 w-3 h-3 rounded-full shadow-[0_3px_4px_0_rgba(0,54,80,0.25)]"
                        style={{
                          background: "linear-gradient(180deg, #EFFAFF 0.48%, #D7F2FF 17.79%, #0078B2 100%)",
                        }}
                      ></span>
                    )}
                    Talent
                    
                  </label>
                </div>
              </div>

              <h1 className="text-7xl font-bold font-dm-sans text-[rgba(102,102,102,1)] mb-2">Stop settling for</h1>
              <h1 className="text-7xl font-bold font-dm-sans text-[rgba(102,102,102,1)]">divided attention</h1>
              <p className="py-6 font-inter text-[rgba(102,102,102,1)]">
                Find remote workers who focus on your business, not 5 others.
              </p>
              <button className="btn bg-[#00A7F8] text-white rounded-box gap-2 mb-16">Join the waitlist</button>
            </div>
          </div>
        </div>


      {/* Breadcrumps */}
      <div className='flex items-center justify-center'>
              <div class="join join-vertical lg:join-horizontal font-inter">
                <div class="badge join-item mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                  </svg>
                  Trial Drive
                </div>
                <div class="badge join-item mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                  </svg>
                  AI Matchmaking
                </div>
                <div class="badge join-item mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                  </svg>
                  KPI Tracker
                </div>
                
              </div>
      </div>








      </div>
    </>
  )
}

export default App;
