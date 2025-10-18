import type { Dispatch, SetStateAction } from "react"
import type { BookItem } from "../../Types"

interface NavbarProps {
    books: BookItem[],
    favs: Set<string>,
    setShowFavs: Dispatch<SetStateAction<boolean>>,
    setShowCart: Dispatch<SetStateAction<boolean>>
    showCart: boolean,
    cart: BookItem[],
    Units: number
}

export default function Navbar({books, favs, cart, setShowCart, setShowFavs, showCart, Units} : NavbarProps) {
  return (
    <div className='w-screen flex items-center justify-center h-20 bg-white shadow-xl fixed top-0 z-20'>
                  <div className='max-w-[1366px] w-full flex justify-between px-6'>
                    <div className='h-full flex items-center'>
                      <div>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-library w-8 h-8 text-blue-600" aria-hidden="true"><path d="m16 6 4 14"></path><path d="M12 6v14"></path><path d="M8 8v12"></path><path d="M4 4v16"></path></svg>
                      </div>
                      <div className='md:flex flex-col hidden'>
                        <h3 className='text-lg mb-[-6px]'>Rincón de Escritos</h3>
                        <h5 className='text-sm'>Tu librería online favorita</h5>
                      </div>
                  </div>
    
                  <div className='flex gap-4 h-full items-center'>
                      <button disabled={books ? false : true} onClick={()=>setShowFavs(true)} className='flex h-8 w-24 border-1 items-center justify-around rounded-md hover:bg-gray-200 cursor-pointer relative'>
                        {
                          favs.size > 0 ? 
                          <>
                          <div className='h-6 w-6 absolute bg-black top-[-12px] rounded-full right-[-10px] text-white text-sm flex items-center justify-center font-semibold'>{favs.size}</div>
                          <img src="/redHeart.png" alt="heart" className='w-4' />
                          </>
                          :
                          <img src="/blackheart.png" alt="heart" className='w-4' />
                        }
                          <h3 className='text-sm text-black font-semibold'>Favoritos</h3>
                      </button>
                      <button  disabled={books ? false : true} onClick={()=>setShowCart(!showCart)} className='h-8 w-24 border-1 flex items-center justify-around rounded-md hover:bg-gray-200 cursor-pointer relative'>
                        {
                          cart && cart.length > 0 ?
                          <>
                          <div className='h-6 w-6 absolute bg-black top-[-12px] rounded-full right-[-10px] text-white text-sm flex items-center justify-center font-semibold'>{Units}</div>
                          </>
                          :
                          null
                        }
                        <img src="/cart.png" alt="cart" className='w-4' />
                        <h3 className='text-sm text-black font-semibold'>Carrito</h3>
                      </button>
                  </div>
                  </div>
                </div>
  )
}
