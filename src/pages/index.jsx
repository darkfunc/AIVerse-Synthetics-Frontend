import Button from '@/components/Button'
import Input from '@/components/Input'
import { Inter } from 'next/font/google'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'

const inter = Inter({ subsets: ['latin'] })

export default function Home() {
  const router = useRouter()
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const checkLogin = async()=>{
    const token = sessionStorage.getItem("token")
    if(!token){
      return router.push('/auth/login')
    }
    const res = await fetch("/api/me", {method:"post", headers:{'Content-Type':'application/json'}, body:JSON.stringify({token})})
    const data = await res.json()
    if(data.status===200){
       console.log('np')
       setIsLoggedIn(true)
    }else{
      sessionStorage.clear()
      setTimeout(() => {
        router.push('/auth/login')
      }, 100);
    }
  }
  useEffect(()=>{
         checkLogin()
  }, [])
  return (
    <main
      className={`flex min-h-screen flex-col items-center justify-center p-6 ${inter.className} bg-black`}
    >
      {
        
      }
    </main>
  )
}
