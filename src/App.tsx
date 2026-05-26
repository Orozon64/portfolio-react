import { useState } from 'react'
import './index.css'
function App() {
  const [userName, setUserName] = useState("")
  const [userComment, setUserComment] = useState("")

  const [comments, setComments] = useState([])

  const [counter, setCounter] = useState(0)
  const creation_date : Date = new Date(2026, 4, 25)
  const differenceInMs: number = new Date().getTime() - creation_date.getTime();
  const millisecondsInDay: number = 1000 * 60 * 60 * 24;

  const numOfDays: number = Math.floor(differenceInMs / millisecondsInDay)

  let numOfDaysText: string = "Strona powstała 25.05.2026 (" + numOfDays + " dni temu)"

  if (numOfDays == 1) {
    numOfDaysText = "Strona powstała 25.05.2026 (" + numOfDays + " dzień temu)"
  }
  else if (differenceInMs <= 0) {
    numOfDaysText = "Strona powstanie 25.05.2026 (za " + Math.abs(numOfDays) + " dni). Witaj, podróżniku w czasie :)"
  }
  function handleSubmit(e) {
    e.preventDefault();
    if (userComment != "") {
      let commenterName = userName
      if (userName == "") {
        commenterName = "Anonim"
      }
      setComments([
        ...comments,
        {
          "id":comments.length,
          "name":commenterName,
          "content":userComment
        }
      ])
      setUserName("")

      setUserComment("")
    }
    
  }
  return (
    <>
      <header>
        <h1 className='text-5xl h-1/10 text-center m-3'>
          Moje portfolio
        </h1>
      </header>
      <hr className='mb-4'/>
      <div className='h-4/5'>
        <h3 className='text-lg m-3 font-bold'>Umiejętności</h3>
        <ul className='list-disc list-inside'>
          <li>Tworzenie aplikacji webowych (HTML, CSS [w tym Bootstrap], JS [w tym React], PHP)</li>
          <li>Podstawy CLI Linuxa i języka Bash</li>
          <li>Programowanie aplikacji desktopowych (WPF)</li>
          <li>Podstawy tworzenia gier w silniku Godot</li>
          <li>Znajomość różnych innych języków programowania (Python, Java)</li>
          <li>Projektowanie i zarządzanie bazami danych (MySQL)</li>
        </ul>
        <h3 className='text-lg  m-3 font-bold'>Interesujące technologie, których jeszcze nie opanowałem (możliwe kierunki rozwoju)</h3>
        <ul className='list-disc list-inside'>
          <li>Programowanie funkcyjne (np. Haskell)</li>
          <li>Języki niższego poziomu (Rust, C)</li>
        </ul>
        <h3 className='text-lg  m-3 font-bold'>Zainteresowania poza programowaniem</h3>
        <ul className='list-disc list-inside'>
          <li>Fizyka i matematyka</li>
          <li>Spacery w górach</li>
        </ul>
        <h3 className='text-lg  m-3 font-bold'>Moje ulubione projekty</h3>
        <ul className='list-disc list-inside'>
          <li>
            <a target='_blank'  href="https://github.com/Orozon64/The-Sauna-Pact" className='hover:text-purple-400 text-blue-400 underline'>The Sauna Pact↗</a>  - gra stworzona w silniku Godot (GDScript) wraz z resztą zespołu na praktykach zagranicznych w Finlandii
          </li>
          <li>
            <a target='_blank' className='hover:text-purple-400 text-blue-400 underline' href='https://github.com/Orozon64/EvoSack'>EvoSack↗</a> - próba samodzielnej implementacji algorytmu genetycznego w C# na podstawie opisu
          </li>

        </ul>
        <h3 className='text-lg  m-3 font-bold'>Skomentuj</h3>
        <form onSubmit={handleSubmit}>
          <label htmlFor="nameInput" className=''>Imię i nazwisko (opcjonalnie)</label><br /><input type="text" id='nameInput' value={userName} onChange={(e)=>{setUserName(e.target.value)}} className='border m-3'/> <br />
          <label htmlFor="commentTA" className=''>Twój komentarz dot. strony</label><br /><textarea className='border mb-3 mt-3' id='commentTA' value={userComment} onChange={(e)=>{setUserComment(e.target.value)}}></textarea> <br />
          <input type="submit" value="Zamieść komentarz" className='bg-green-500 text-black p-3 rounded-md border-white hover:border active:font-bold'/>
        </form>
        

        <h3 className='text-lg  m-3'>Komentarze ({comments.length})</h3>
        <div className="flex flex-col items-center">
          {
            comments.map(comment => <p key={comment.id} className='rounded-lg bg-gray-300 text-black border-2 border-white m-2 p-2 w-md text-left'>
              {comment.name}: {comment.content}
            </p>)
          }
        </div>
            
        
        
      
      </div>
      <hr className='mt-4'/>
      <footer className='h-1/10'>
        <button onClick={(e)=>{setCounter(counter+1)}} className='bg-green-500 text-black p-1 rounded-md m-3 border-white hover:border-2'>👍 {counter}
      </button>  
        Autor: Ignacy Guminiak <a href="https://github.com/Orozon64" target="_blank" rel="noopener noreferrer" className='text-blue-400 hover:text-purple-400 underline'>(GitHub)↗</a> <p>{numOfDaysText}</p>
      </footer>
    </>
  )
}

export default App
