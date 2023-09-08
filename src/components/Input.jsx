import { useState } from "react";
import {MdVisibility, MdVisibilityOff} from "react-icons/md"

const Input = ({label, isPassword, type, placeholder, id, isRequired, className, isDisabled}) => {
  const [visible, setVisible] = useState(false)
  const [value, setValue] = useState("")
  return ( 
        <div className="w-full h-auto my-2 flex flex-col shrink-0 max-h-[71px]">
           <label htmlFor={id} className="text-left text-sm my-2 text-black font-bold">{label}</label>
           <div className="max-w-[250px] shrink-0 border-box">
           <input
              type={visible?"text":type}
              id={id}
              placeholder={placeholder || ""}
              required={isRequired}
              name={id}
              autoComplete="new-password"
              onInput={(e)=>setValue(e.currentTarget.value)}
              disabled={isDisabled?isDisabled:false}
              className={`border-2 max-w-[350px] min-w-[260px] font-semibold py-1  px-3 relative h-[35px] rounded-md bg-transparent text-black text-sm  focus:outline-1 ${isDisabled?'cursor-not-allowed':'cursor-text'} `} />
             {isPassword?<button type="button" className={`text-left relative -top-7 left-[14.3rem] text-black ${className?className:""} ${isDisabled?'hidden':'cursor-pointer'}`} onClick={()=>setVisible(!visible)} disabled={isDisabled?isDisabled:false}>{visible?<MdVisibilityOff/>:<MdVisibility/>}</button>:""}
           </div>
        </div>
   );
}
 
export default Input;