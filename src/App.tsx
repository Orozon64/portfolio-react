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

  const [numOfDays, setNumOfDays] = useState(Math.floor(differenceInMs / millisecondsInDay))

  let numOfDaysText = "Strona powstała 25.05.2026 (" + numOfDays + " dni temu)"

  if (differenceInMs == 1) {
    numOfDaysText = "Strona powstała 25.05.2026 (" + numOfDays + " dzień temu)"
  }
  else if (differenceInMs <= 0) {
    numOfDaysText = "Strona powstanie 25.05.2026 (za " + Math.abs(numOfDays) + "dni). Witaj, podróżniku w czasie :)"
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
        <h1 className='h-1/10'>
          Moje portfolio - Ignacy Guminiak
        </h1>
      </header>
      <div className='h-4/5'>
        <h3 className='text-lg text-white'>Umiejętności</h3>
        <ul className='list-disc text-left'>
          <li>Tworzenie aplikacji webowych (HTML, CSS (w tym Bootstrap), JS (w tym React), PHP</li>
          <li>Podstawy CLI Linuxa i języka Bash</li>
          <li>Programowanie aplikacji desktopowych (WPF)</li>
          <li>Podstawy tworzenia gier w silniku Godot</li>
          <li>Znajomość różnych innych języków programowania (Python, Java)</li>
        </ul>
        <h3 className='text-lg text-white'>Zainteresowania poza programowaniem</h3>
        <ul className='list-disc text-left'>
          <li>Fizyka i matematyka</li>
          <li>Spacery w górach</li>
        </ul>
        <h3 className='text-lg text-white'>Moje ulubione projekty</h3>
        <ul className='list-disc text-left'>
          <li>
            <a target='_blank'  href="https://github.com/Orozon64/The-Sauna-Pact" className='text-blue-400'>The Sauna Pact↗</a>  - gra stworzona w silniku Godot (GDScript) wraz z resztą zespołu na praktykach zagranicznych w Finlandii
          </li>
          <li>
            <a target='_blank' className='text-blue-400' href='https://github.com/Orozon64/EvoSack'>EvoSack↗</a> - próba samodzielnej implementacji algorytmu genetycznego w C# na podstawie opisu
          </li>

        </ul>
        <h3 className='text-lg text-white'>Skomentuj</h3>
        <form onSubmit={handleSubmit}>
          <label htmlFor="nameInput" className='text-white'>Imię i nazwisko (opcjonalnie)</label><br /><input type="text" id='nameInput' value={userName} onChange={(e)=>{setUserName(e.target.value)}} className='border m-3'/> <br />
          <label htmlFor="commentInput" className='text-white'>Twój komentarz dot. strony</label><br /><input type="text" id='commentInput' value={userComment} onChange={(e)=>{setUserComment(e.target.value)}} className='border m-3'/> <br />
          <input type="submit" value="Wyślij" className='bg-green-500 text-black w-1/4 rounded-md'/>
        </form>
        

        <h3 className='text-lg text-white'>Komentarze</h3>
        <div className='flex-col items-center justify-center'>
            {
            comments.map(comment => <div key={comment.id} className='rounded-lg bg-gray-300 text-black border-3 border-white m-3 text-left p-2'>
              <p>{comment.name}: {comment.content}</p>
            </div>)
          }
        </div>
        
      <button onClick={(e)=>{setCounter(counter+1)}} className='bg-green-500 text-black w-1/10 rounded-md'>👍 {counter}
      </button>  
      </div>
      <hr className='mt-4'/>
      <footer className='h-1/10'>
        {numOfDaysText}
      </footer>
    </>
  )
}

export default App
