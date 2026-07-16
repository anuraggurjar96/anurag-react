import { useState } from 'react' // 💡 NOTE: React se useState hook ko import kiya taaki hum screen ki 'state' (memory) ko control kar sakein.

function App() {
  // 💡 NOTE: Humne ek state variable banaya 'color' naam ka.
  // -> color: Isme abhi ka rang save rehta hai (shuruat me humne 'bg-red-500' rakha hai).
  // -> setColor: Yeh ek function hai, jab bhi hume color badalna hoga, hum isi ko call karenge.
  const [color, setColor] = useState('bg-red-500')

  return (
    // 💡 NOTE 1: ${color} likhne se state ki value automatic yahan class ban jayegi.
    // 💡 NOTE 2: 'w-screen h-screen' ka matlab hai poori width aur height cover karna.
    // 💡 NOTE 3: 'duration-300' ki wajah se rang badalte waqt smooth animation (fade effect) hota hai.
    <div className={`${color} w-screen h-screen duration-300`}>
      
      {/* 💡 NOTE 4: 'fixed' aur 'bottom-12' ka matlab hai ki yeh poora white bar screen ke niche chipka rahega */}
      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">    
        
        {/* 💡 NOTE 5: 'bg-white rounded-3xl shadow-lg' se buttons ke peeche ek sundar sa white rounded box banta hai */}
        <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl">
          
          {/* 🔴 RED BUTTON
              onClick={() => setColor('bg-red-500')} ka matlab hai:
              Jab is button par click ho, toh setColor function chalao aur color variable ko badalkar 'bg-red-500' kar do. */}
          <button
            className="outline-none px-4 py-1 rounded-full bg-red-500 text-white shadow-sm" 
            onClick={() => setColor('bg-red-500')}
          >
            Red
          </button>

          {/* 🟢 GREEN BUTTON
              Jaise hi click hoga, setColor state ko 'bg-green-500' dega, aur React automatic background badal dega. */}
          <button
            className="outline-none px-4 py-1 rounded-full bg-green-500 text-white shadow-sm" 
            onClick={() => setColor('bg-green-500')}
          >
            Green
          </button>

          {/* 🔵 BLUE BUTTON
              Siddha niyam hai: Click -> State Change -> React Re-render (Screen Refresh) -> Naya Rang Display. */}
          <button
            className="outline-none px-4 py-1 rounded-full bg-blue-500 text-white shadow-sm" 
            onClick={() => setColor('bg-blue-500')}
          >
            Blue
          </button>

          {/* 🟠 ORANGE BUTTON */}
          <button
            className="outline-none px-4 py-1 rounded-full bg-orange-500 text-white shadow-sm" 
            onClick={() => setColor('bg-orange-500')}
          >
            Orange
          </button>

          {/* 🟡 YELLOW BUTTON
              Yahan 'text-black' kiya hai kyunki peele background par white text saaf dikhta nahi hai. */}
          <button
            className="outline-none px-4 py-1 rounded-full bg-yellow-500 text-black shadow-sm" 
            onClick={() => setColor('bg-yellow-500')}
          >
            Yellow
          </button>

        </div>
      </div>

    </div> 
  ) 
} 

export default App

// =========================================================================
// 🧠 QUICK REVISION SUMMARY (Hamesha yaad rakhne ke liye):
// =========================================================================
// Question 1: Button click karne par background kaise badla?
// Answer: Click karne par 'onClick' trigger hua -> Usne 'setColor()' ko naya rang diya -> 
//         State badalte hi React ne automatic page ko naye rang ke saath refresh (re-render) kar diya.
//
// Question 2: Hame return block ke bahar error kyun aa raha tha?
// Answer: Kyunki React ke return() ke andar jo sabse pehla parent <div> shuru hota hai aur jahan
//         woh khatam (</div>) hota hai, uske BAHAR hum kuch bhi nahi likh sakte, comment bhi nahi!
//         Hame jo bhi comment likhna hai, woh us main div ke ANDER hi likhna hoga `{/* aise */}`.
// =========================================================================
