import { useState, useCallback, useEffect, useRef } from 'react' // 💡 NOTE: useRef ko import kiya

function App() {
  // States (Memory)
  const [length, setLength] = useState(8) 
  const [numberAllowed, setNumberAllowed] = useState(false) 
  const [charAllowed, setCharAllowed] = useState(false) 
  const [password, setPassword] = useState("") 

  // ==========================================
  // 1. useRef HOOK INTERACTION
  // ==========================================
  // Humne ek 'passwordRef' naam ka ref banaya aur shuruat me use 'null' (khali) rakha.
  // Iska kaam hai input box ka reference (control) apne paas pakad kar rakhna.
  const passwordRef = useRef(null)

  // Password Generator Logic
  const passwordGenerator = useCallback(() => {
    let pass = "" 
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz" 

    if (numberAllowed) str += "0123456789" 
    if (charAllowed) str += "!@#$%^&*()_+~`|}{[]" 

    for (let i = 1; i <= length; i++) {
      let charIndex = Math.floor(Math.random() * str.length) 
      pass += str.charAt(charIndex) 
    }

    setPassword(pass) 

  }, [length, numberAllowed, charAllowed, setPassword]) 

  // ==========================================
  // 2. COPY TO CLIPBOARD FUNCTION WITH SELECT EFFECT
  // ==========================================
  const copyPasswordToClipboard = useCallback(() => {
    // 💡 NOTE: 'passwordRef.current?.select()' se input box ka text neele rang se highlight (select) ho jata hai.
    passwordRef.current?.select()
    
    // 💡 OPTIONAL VALUE SELECTION: Agar aap chahein ki sirf pehle 20 characters hi select hon, toh aap niche wali line use kar sakte hain:
    // passwordRef.current?.setSelectionRange(0, 20)

    // Password ko clipboard me copy karne ka main core browser feature
    window.navigator.clipboard.writeText(password)
  }, [password])

  // Auto-run when dependencies change
  useEffect(() => {
    passwordGenerator()
  }, [length, numberAllowed, charAllowed, passwordGenerator])

  return (
    <div className="w-screen h-screen bg-neutral-900 flex flex-col items-center pt-10 px-4 select-none">
      
      <h1 className='text-4xl text-center text-white font-bold mb-8'>
        Password Generator
      </h1>

      <div className="w-full max-w-md mx-auto shadow-2xl rounded-2xl p-6 bg-neutral-800 text-orange-500">
        
        {/* DISPLAY BOX & COPY BUTTON */}
        <div className="flex shadow rounded-xl overflow-hidden mb-6 bg-neutral-700">
          <input
            type="text"
            value={password} 
            className="outline-none w-full py-2 px-4 bg-transparent text-white font-mono text-lg"
            placeholder="Password"
            readOnly 
            ref={passwordRef} // 💡 NOTE: Input box ko bataya ki tera master 'passwordRef' hai.
          />
          <button
            onClick={copyPasswordToClipboard} // 💡 NOTE: Ab yeh naye function ko call karega jo select bhi karega aur copy bhi.
            className='outline-none bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 shrink-0 font-medium active:scale-95 duration-100'
          >
            Copy
          </button>
        </div>

        {/* INPUT CONTROLS PANEL */}
        <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-sm font-medium text-neutral-300'>
          
          {/* SLIDER */}
          <div className='flex items-center gap-x-2'>
            <input 
              type="range"
              min={6}
              max={100}
              value={length} 
              className='cursor-pointer accent-orange-500'
              onChange={(e) => setLength(Number(e.target.value))} 
            />
            <label>Length: <span className="text-orange-500 font-bold">{length}</span></label>
          </div>

          {/* NUMBERS */}
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              defaultChecked={numberAllowed}
              id="numberInput"
              className="accent-orange-500 cursor-pointer h-4 w-4"
              onChange={() => setNumberAllowed((prev) => !prev)} 
            />
            <label htmlFor="numberInput" className="cursor-pointer">Numbers</label>
          </div>

          {/* CHARACTERS */}
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              defaultChecked={charAllowed}
              id="characterInput"
              className="accent-orange-500 cursor-pointer h-4 w-4"
              onChange={() => setCharAllowed((prev) => !prev)} 
            />
            <label htmlFor="characterInput" className="cursor-pointer">Characters</label>
          </div>

        </div>

      </div>
    </div>
  )
}

export default App





// =========================================================================
// 🧠 INTERVIEW QUESTIONS & REVISION NOTES 
// =========================================================================
//
// Q1: useCallback hook kyun lagaya? Agar ise hata dein toh kya hoga?
// Ans: React me state badalne par component re-render hota hai aur andar ke functions memory me 
//      dobara bante hain. useCallback is function ko memory me cache (freeze) kar deta hai taaki 
//      baar-baar scratch se na bane. Agar ise hata dein toh code chalega par performance slow ho jayegi.
//
// Q2: useCallback aur useEffect dono ek saath kyun use kiye? Farq kya hai?
// Ans: useCallback ka kaam sirf function ko optimise karke memory me SAVE rakhna hai (yeh khud nahi chalta).
//      useEffect ka kaam us function ko actual me screen par EXECUTE (run) karna hai jab page load ho.
//
// Q3: setNumberAllowed((prev) => !prev) me 'prev' kya hai? !numberAllowed kyun nahi likha?
// Ans: 'prev' me state ki bilkul current/latest value hoti hai. React me state updates asynchronous (batch me)
//      hote hain. Agar user tezi se click karega toh purani value miss ho sakti hai. (prev) => !prev hamesha
//      100% sahi aur latest value ko hi ulatne (toggle karne) ki guarantee deta hai.
//
// Q4: Dependency array kya hai aur setPassword kyun dala?
// Ans: Dependency array batati hai ki function ko kab apni memory update karni hai (length, number ya character badalne par).
//      setPassword ek state setter function hai jo badalta nahi hai, par safe coding standards aur warnings 
//      se bachne ke liye ise array me dalna sahi tarika hai.
//
// =========================================================================
// 🧠 UPDATE: INTERVIEW QUESTIONS WITH 'useRef' HOOK
// =========================================================================
//
// Q5: useRef Hook kya hai aur is project me iska kya kaam hai?
// Ans: useRef ka use hum tab karte hain jab hume React me DOM (HTML Elements) ko directly access ya 
//      manipulate karna ho. Is project me humne input box ke andar ke text ko 'select' (highlight) 
//      karne ke liye input element ka reference pakadne me useRef ka use kiya hai.
//
// Q6: 'passwordRef.current?.select()' me 'current' aur '?' ka kya matlab hai?
// Ans: 'current' ka matlab hai ki ref abhi is samay kis actual HTML element ko point kar raha hai 
//      (hamare case me input box ko). '?' (Optional Chaining) ek safety check hai jo yeh dekhta hai 
//      ki agar kisi wajah se input element screen par load nahi hua, toh code crash na ho balki safe rahe.
//
// Q7: setSelectionRange(0, 20) ka kya use hai?
// Ans: Agar hum poora password select karne ke bajay sirf ek limited hissa select karna chahte hain 
//      (jaise starting se lekar 20th character tak), toh hum range set karne ke liye iska use karte hain.
//
// =========================================================================


