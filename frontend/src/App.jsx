import { useContext } from "react";
import Editor from "./components/Editor"
import Result from "./components/Result"
import { DataContext } from "./context/DataProvider";


const App = () => {

  const {html, setHtml, css, setCss, js, setJs} = useContext(DataContext);

  return (
    <div className='h-screen'>
      <div className='h-[60%] bg-zinc-900 p-4 flex gap-4 items-center justify-evenly'>
        <Editor 
          heading="html"
          icon="</>"
          color="bg-red-500"
          value={html}
          onChange={setHtml}
        />
        <Editor 
          heading="Css"
          icon="*"
          color="bg-blue-400"
          value={css}
          onChange={setCss}
        />
        <Editor
          heading="javascript"
          icon="()"
          color="bg-yellow-400"
          value={js}
          onChange={setJs}
        />
      </div>
      <div className='h-[40%] bg-white overflow-hidden'>
        <Result />
      </div>
    </div>
  )
}

export default App