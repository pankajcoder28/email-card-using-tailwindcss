
function App() {
  return (
    <div className="flex items-center justify-center h-screen bg-zinc-700">
      <div className="bg-zinc-800 p-2 mx-6 rounded-2xl">
        <div className="flex flex-col md:flex-row rounded-l-xl">
          <img src="https://images.unsplash.com/photo-1779113940974-97e682627830?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1fHx8ZW58MHx8fHx8" alt="img" class="rounded-xl object-fit h-80 md:flex-row md:rounded-l-xl md:rounded-r-none md:h-64 transform hover:scale-104 duration-200" />
          <div className="p-6 md:p-12">
            <h2 className="font-serif text-xl font-medium text-center text-white md:text-left">Get a wonderful trip in summer</h2>
            <p className=" text-white text-center max-w-xs my-4 text-xs leading-5 tracking-wide md:text-left">get you bag pack ready and came along with your friends and family</p>
            <div class="flex flex-col space-y-4 md:flex-row md:space-x-4 md:space-y-0">
              <input type="text" placeholder="enter your email" class="text-white p-2 rounded  border" />
              <button class="p-2 bg-green-300 rounded font-medium  cursor-pointer md:p-3 hover:text-white hover:bg-green-400">subscribe</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
