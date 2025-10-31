
import './App.css'

function App() {

  return (
    <>
      <section className='h-screen w-screen bg-[#19A1AD] relative overflow-hidden flex justify-center items-center '>
        <img src="bg-pattern-bottom.svg" alt="" className='absolute bottom-[-150px] md:bottom-[-600px] right-[-190px] md:right-[-250px] ' />
        <img src="bg-pattern-top.svg" alt="" className='absolute top-[-200px] md:top-[-520px] left-[-180px] md:left-[-250px] ' />
        <div className='h-[375px] w-[330px] md:w-[350px] bg-white shadow-xl rounded-xl relative '>
          <img src="bg-pattern-card.svg" alt="" className='rounded-t-xl' />
          <div className='h-[110px] w-[110px] rounded-full bg-white relative  top-[-55px] left-[115px] '>
            <div className='h-[100px] w-[100px] rounded-full overflow-hidden absolute top-[5px] left-[5px]'>
              <img src="image-victor.jpg" alt="" className='h-full w-full object-cover  ' />
            </div>
          </div>
          <h1 className='relative top-[-30px] text-center font-bold text-lg md:text-xl text-gray-600 '>Victor Crest <span className='font-normal text-gray-500 '>26</span></h1>
          <p className='relative top-[-27px] text-center text-gray-500 '>London</p>
          <hr className='h-0.5 bg-gray-200 outline-none border-none' />
          <div className='flex items-center justify-evenly'>
            <div className='flex flex-col items-center'><h2 className='text-gray-600 font-bold text-xl md:text-2xl '>80K</h2>
            <p className='text-gray-400 text-sm'> Followers</p></div>
            <div className='flex flex-col items-center'><h2 className='text-gray-600 font-bold text-xl md:text-2xl '>803K</h2>
            <p className='text-gray-400 text-sm'> Likes</p></div>
            <div className='flex flex-col items-center'><h2 className='text-gray-600 font-bold text-xl md:text-2xl '>1.4K</h2>
            <p className='text-gray-400 text-sm'> Photos</p></div>
            
          </div>
        </div>
      </section>
    </>
  )
}

export default App
