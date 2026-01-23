'use client'
import { CalendarRange } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function Sidebar() {

const pathname = usePathname()
  const options = [
    { path: '/main/agenda', name: 'Agenda', icon: <CalendarRange width={24}/> },
  ];

  return (
    <div className="flex flex-col h-screen p-6 border-border/40 border-r w-60 items-center">
      <div className="w-40">
        <img src="/logo.png" alt="logo" />
      </div>

      <ul className='pt-8 w-full'>
       <h3 className='font-semibold text-lg'>Início</h3>
        {options.map((option, index) => 
          <li key={index} className={`flex gap-1 items-center justify-start text-md px-2 py-3 ${pathname == option.path ? 'bg-primary text-background rounded-xl': ''}`}>{option.icon} <p>{option.name}</p></li>
        )}
      </ul>
    </div>
  );
}
