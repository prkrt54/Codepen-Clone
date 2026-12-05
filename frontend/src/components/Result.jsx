import { useContext, useEffect, useRef, useState } from 'react'
import { DataContext } from '../context/DataProvider'

const Result = ({ autoRun, runRequest }) => {

    const [src, setSrc] = useState('');
    const previousRunRequest = useRef(runRequest);

    const {html, css, js} = useContext(DataContext);

    const srcCode = `
       <html>
          <body>${html}</body>
          <style>${css}</style>
          <script>${js}</script>
       </html>
    `

    useEffect(() => {
        if (!autoRun) {
            return;
        }

        const timeout = setTimeout(() =>{
            setSrc(srcCode);
        }, 1000)

        return () => clearTimeout(timeout);
    }, [autoRun, srcCode]);

    useEffect(() => {
        if (previousRunRequest.current === runRequest) {
            return;
        }

        previousRunRequest.current = runRequest;
        setSrc(srcCode);
    }, [runRequest, srcCode]);

  return (
    <>
      <iframe 
          srcDoc={src}
          title='output'
          sandbox='allow-scripts'
          frameBorder={0}
          width='100%'
          height='100%'
          className='block h-full w-full border-0 bg-[#0b1020]'
        />
    </>
  )
}

export default Result