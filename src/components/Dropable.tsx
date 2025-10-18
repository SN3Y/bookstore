import { useEffect, useRef, useState } from "react"

export default function Dropable({handleSelect, options }: {handleSelect: (o: string)=>void, options: string[]}) {


    const drop = useRef<HTMLDivElement>(null)
    const [HEIGHT, setHeight] = useState<string>()
    const [open, setOpen] = useState<boolean>(false)

    const [label, setLabel] = useState<string>()

    useEffect(()=>{
        if(drop.current && open) {
            setHeight(`-${drop.current.offsetHeight + 3}px`)
        }
        console.log(HEIGHT);
    },[options, HEIGHT, open, drop]);

    

  return (
    <div className='bg-gray-200 rounded-lg h-9 items-center justify-between px-2 w-full flex relative z-20'>
        <div ref={drop} className={`bg-gray-200  w-full left-0 p-4 rounded-xl border-[.5px] border-gray-300 delay-300 ${open ? "absolute" : "hidden"} overflow-hidden`} style={{bottom: HEIGHT}}>
          <div>
            {
                options.map((o , i)=> 
                        <p key={i} className="cursor-pointer" onClick={()=>{
                        handleSelect(o);
                        setOpen(false);
                        setLabel(o);
                    }}>
                        {o}
                    </p>
                )
            }
          </div>
        </div>
        <p>{label ?? options[0]}</p>
        <button onClick={()=>setOpen(!open)} className="cursor-pointer z-30">
            <img src="/chevron-down.svg" alt="chevron-down" className={`w-4 ${open ? "rotate-180" : ""}`}/>
        </button>
    </div>
  )
}
