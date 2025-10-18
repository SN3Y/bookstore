import { useEffect, useState, type Dispatch, type SetStateAction } from "react"
import type { BookItem } from "../../Types"


interface CartProps {
    showCart: boolean,
    setShowCart: Dispatch<SetStateAction<boolean>>,
    cartItem: BookItem[],
    handleCart: ({book, minus}:{book: BookItem, minus?: boolean}) => void,
    removeCartItem: ({id}: {id : string}) => void,
}

export default function Cart({showCart, setShowCart, cartItem, handleCart, removeCartItem}: CartProps) {

  const [cart, setCart] = useState<BookItem[]>([])

  

  useEffect(()=>{
    setCart(cartItem)
  },[cartItem])

  const Subtotal = cart.reduce((sum, item) => sum + Number(item.saleInfo.listPrice?.amount) * item.units!, 0);
  const Units = cart.reduce((sum, item) => sum + Number(item.units ? item.units : 0),0)

  return (
     <div className={`overflow-hidden fixed z-30 ${showCart ? "show-container" : "hide-container"} w-screen h-screen`}>
                <div onClick={()=>setShowCart(false)} className={`fixed z-40 h-screen left-0 w-screen`}></div>
                <div className={`${showCart ? "show-cart" : "hide-cart"} fixed w-screen bg-white z-50 h-screen overflow-hidden md:w-2/3 xl:w-1/3 2xl:w-1/4 right-[100%]`}>
                
                  <div className='p-4 flex justify-between'>

                    <div>
                      {
                        Units === 0 ?
                        <div>
                          <h2 className='text-black font-semibold'>Carrito de compras</h2>
                          <h3>Tu carrito está vacío</h3>
                        </div>
                        :
                        <>
                         <div>
                          <h2 className='text-black font-semibold'>Carrito de compras</h2>
                          <h3>{Units} artículo(s) en tu carrito</h3>
                        </div>
                        </>
                      }
                    </div>
                    <button onClick={()=>setShowCart(false)} className='w-6 h-6 border-1 place-items-center place-content-center rounded-md cursor-pointer hover:bg-gray-200'>
                      <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke={"currentColor"}
                      strokeWidth={3}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className='w-4'
                      aria-hidden="true"
                    >
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                    </button>

                  </div>

                  {
                    cart.length === 0 ?
                    <div className='place-items-center p-6 pt-24 text-center'>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke={"currentColor"}
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          className='w-16 text-gray-300'
                        >
                          <circle cx="9" cy="21" r="1" />
                          <circle cx="20" cy="21" r="1" />
                          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61l1.38-7.39H6" />
                        </svg>
                        <h1>No hay artículos en el carrito</h1>
                    </div>
                    :
                    <div className='grid p-3 gap-3'>
                        {
                          cart.map( book => 
                            <div key={book.id} className='border-1 border-gray-300 p-4 rounded-md flex relative'>
                                <div className='flex w-full max-w-[70%] gap-2'>
                                  <div>
                                    <img src={book.volumeInfo.imageLinks.thumbnail} alt="image-icon" className='w-20 rounded-md' />
                                  </div>
                                  <div className='flex flex-col gap-2'>
                                    <h1 className='text-xs  font-semibold'>{book.volumeInfo.title}</h1>
                                    <h2 className='text-sm  font-semibold text-gray-600'>{book.volumeInfo.authors}</h2>
                                    <h2 className='text-md  font-semibold text-green-600'>$COP {book.saleInfo.listPrice?.amount}</h2>
                                  </div>
                                </div>

                                <button onClick={()=>removeCartItem({id: book.id})} className='absolute right-3 top-3 p-1 hover:bg-gray-200 rounded-md'>
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke={"currentColor"}
                                    strokeWidth={2}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="w-6"
                                    aria-hidden="true"
                                  >
                                    <polyline points="3 6 5 6 21 6" />
                                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6m3 0V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
                                    <line x1="10" y1="11" x2="10" y2="17" />
                                    <line x1="14" y1="11" x2="14" y2="17" />
                                  </svg>
                                </button>

                                <div className='flex gap-4 absolute bottom-3 right-6 place-items-center'>

                                  <button onClick={()=>handleCart({book, minus: true})} disabled={book.units && book.units <= 1 ? true : false} className={`p-2 flex justify-center font-bold text-lg rounded-md w-8 h-8 items-center border-1 border-gray-200 hover:bg-gray-200 ${book.units && book.units <= 1 ? "hover:bg-white" : ""}`}>-</button>
                                  <p className='text-black font-semibold'>{book.units}</p>
                                  <button onClick={()=>handleCart({book})} className='p-2 flex justify-center font-bold text-lg rounded-md w-8 h-8 items-center border-1 border-gray-200 hover:bg-gray-200'>+</button>

                                </div>

                            </div> 
                          )
                        }

                        <div className='border-b-1 border-gray-300 p-4'>
                          <div className='flex justify-between'>
                            <h2 className=''>Subtotal:</h2>
                            <h2>$COP {Subtotal}</h2>
                          </div>
                          <div className='flex justify-between'>
                            <h2 className=''>Envío:</h2>
                            <h2>$COP 5000</h2>
                          </div>
                        </div>
                        <div className='flex justify-between'>
                            <h2 className='text-black'>Total:</h2>
                            <h2 className='text-lg text-green-600 font-semibold'>$COP {Subtotal + 5000}</h2>
                          </div>

                          <button className='p-2 mt-6 bg-gray-800 text-gray-300 rounded-xl'>Proceder al Pago</button>
                    </div>
                  }

                </div>
              </div>               
  )
}
