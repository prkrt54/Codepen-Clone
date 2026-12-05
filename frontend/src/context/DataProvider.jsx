import { useEffect, useState} from 'react'
import { createContext } from 'react'

export const DataContext = createContext();

const DEFAULT_CODE = Object.freeze({
  html: "",
  css: "",
  js: ""
});

const DataProvider = (props) => {

    const [html, setHtml] = useState(() => localStorage.getItem("codepen-html") || DEFAULT_CODE.html);
    const [css, setCss] = useState(() => localStorage.getItem("codepen-css") || DEFAULT_CODE.css);
    const [js, setJs] = useState(() => localStorage.getItem("codepen-js") || DEFAULT_CODE.js);

    // save to localstorage when content update
    useEffect(() => {
      localStorage.setItem("codepen-html", html);
    }, [html]);

    useEffect(() => {
      localStorage.setItem("codepen-css", css);
    }, [css]);

    useEffect(() => {
      localStorage.setItem("codepen-js", js);
    }, [js]);
  return (
    <DataContext.Provider
       value={{
         html,
         setHtml,
         css,
         setCss,
         js,
         setJs,
         defaultCode: DEFAULT_CODE
       }}
    >
        {props.children}
    </DataContext.Provider>
  )
}

export default DataProvider