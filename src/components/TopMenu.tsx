import Link from 'next/link';
import Image from 'next/image';
export default function TopMenu() {
  return (
    <nav className='sticky top-0 z-50 border-b border-[#d7d1d1] bg-[#f6f2eb]/80 backdrop-blur'>
      <div className='mx-auto flex max-w-7xl items-center justify-between px-6 py-4'>
        {/* Logo */}
        <div className='flex items-center'>
          <Image
            src='/img/logo.png'
            width={50}
            height={50}
            alt='gato verde'
          />
          <Link
            href='/'
            className='text-2xl font-bold tracking-tight text-[#329450] font-title'>
            Gato Verde
          </Link>
        </div>

        {/* Menu */}
        <div className='hidden items-center gap-10 md:flex'>
          <Link
            href='#masajes'
            className='text-md font-medium text-neutral-700 transition hover:text-green-700' >
            Masajes
          </Link>

          <Link
            href='#productos'
            className='text-md font-medium text-neutral-700 transition hover:text-green-700'>
            Productos
          </Link>

          <Link
            href='#nosotros'
            className='text-md font-medium text-neutral-700 transition hover:text-green-700'>
            Nosotros
          </Link>

          <Link
            href='#contacto'
            className='text-md font-medium text-neutral-700 transition hover:text-green-700'>
            Contacto
          </Link>
        </div>

        {/* WhatsApp */}
        <Link
          href='https://wa.me/525527522093'
          target='_blank'
          rel='noopener noreferrer'
          className='rounded-full bg-green-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700'>
          WhatsApp
        </Link>
      </div>
    </nav>
  );
}
