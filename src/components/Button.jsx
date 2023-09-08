const Button = ({value, onClick, id, type, className}) => {
  return ( 
    <button id={id} type={type || "button"} className={"max-w-[200px] py-2 rounded-md text-sm px-4 bg-black text-white font-bold hover:brightness-100 brightness-75 cursor-pointer" + className} onClick={onClick || undefined}>{value}</button>
   );
}
 
export default Button;