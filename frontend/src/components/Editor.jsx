import { useState } from 'react'
import { Controlled as ControlledEditor } from 'react-codemirror2'
import 'codemirror/lib/codemirror.css';
import 'codemirror/theme/material.css';
import 'codemirror/mode/xml/xml'
import 'codemirror/mode/javascript/javascript'
import 'codemirror/mode/css/css'



const Editor = ({heading, icon, color, value, onChange}) => {

    const [open, setOpen] = useState(true);

    const handleChange = (editor, data, value) => {
        onChange(value);
    }

  return (
    <div className='h-[100%] w-[30%] grow basis-0' style={open ? null : {flexGrow: 0}}>
        <div className='h-[10%] w-[100%] text-white flex gap-4 items-center justify-between p-2'>
            <div className='flex items-center gap-1'>
                <h2 className={`${color} px-2 rounded`}>{icon}</h2>
                <h1>{heading}</h1>
            </div>
            <h1 
               className='text-white'
               onClick={() => setOpen(prevState => !prevState)}
            >
                <i className="ri-expand-diagonal-s-line"></i>
            </h1>
        </div>
        <ControlledEditor
          value={value}
          onBeforeChange={handleChange}
          options={{
            theme: 'material',
            lineNumbers: true
          }}
        />
    </div>
  )
}

export default Editor