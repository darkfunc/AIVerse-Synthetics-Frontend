import Button from '@/components/Button';
import Input from '@/components/Input';
import { Nunito } from 'next/font/google';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { toast } from 'react-toastify';

const nunito = Nunito({ subsets: ['cyrillic'] });

export default function Home() {
  const router = useRouter();

  const checkLogin = async () => {
    const token = sessionStorage.getItem('token');

    if (!token) {
      return router.push('/auth/login');
    }

    try {
      const res = await fetch('/api/me', {
        method: 'post',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      });

      const data = await res.json();

      if (data.status === 200) {
        router.push('/dashboard');
      } else {
        sessionStorage.clear();
        setTimeout(() => {
          router.push('/auth/login');
        }, 100);
      }
    } catch (error) {
      console.error('An error occurred while checking login:', error);
      toast.error('An error occurred while checking login.');
    }
  };

  useEffect(() => {
    checkLogin();
  }, []);

  return (
    <main
      className={`flex min-h-screen flex-col items-center justify-center p-6 ${nunito.className} bg-black`}
    >
      Hello
    </main>
  );
}
