import './App.css'
import {data} from "../data"

import { useEffect, useMemo, useState } from 'react'
import type { categories, BookItem } from '../Types'
import Spinner from './components/Spinner'
import BookCard from './components/BookCard'
import Dropable from './components/Dropable'
import { Categories, Options } from './constants'
import Cart from './components/Cart'
import Navbar from './components/Navbar'



export default function App() {

  const [showFavs, setShowFavs] = useState<boolean>(false)
  const [showCart, setShowCart] = useState<boolean>(false)
  const [books, setBooks] = useState<BookItem[]>()
  const [loading, setLoading] = useState<boolean | undefined>(false)
  const [category, setCategory] = useState<categories | string>()
  const [option, setOption] = useState<string>()
  const [cart, setCart] = useState<BookItem[]>([])

  const [favs, setFav] = useState<Set<string>>(new Set())

  const [search, setSearch] = useState<string>("")

  const Units = cart.reduce((sum, item) => sum + Number(item.units ? item.units : 0),0)


  const handleFavs = ({book} : {book: BookItem}) => {
    
    setFav((prev) => {
      const newFavorites = new Set(prev);
        if(newFavorites.has(book.id)) {
          newFavorites.delete(book.id);
        }
        else {
          newFavorites.add(book.id)
        }
        return newFavorites
    });
 
  }

  const handleCart = ({book, minus} : {book : BookItem, minus?: boolean}) => {

    if(minus) {
      if(minus){
        setCart((prev) => {
          const existingItem = prev.find((item) => item.id === book.id)
          if(existingItem) {

            return prev.map((item) => item.id === book.id && item.units ? {...item, units:  item.units -1}: item);
          }
          return [...prev, {...book}]
        })
      }
    }
    else  setCart((prev) => {
        const existingItem = prev.find((item) => item.id === book.id)
        if(existingItem) {
          return prev.map((item) => item.id === book.id ? {...item, units: item.units ? item.units + 1 : 1} : item);
        }
        else return [...prev, {...book, units: 1}]
      });
  }

  const handleCategory = (cat: string) => {
    
    if(cat === "Todas las categorías") setCategory(undefined)
      else setCategory(cat)
  }

  const filterPrice = (option: string) => {
    setOption(option)
  }

  const removeCartItem = ({id}: {id: string}) => {
    setCart((prev) => {
     prev.map((item) => item.id === id ? {...item, units: 0}: item)
     return [...prev, {...prev.filter(e => e.id === id)[0], units: 0}].filter(b => b.id !== id)
    })
  }


  /* filters */

  const filterBooks = useMemo(()=> {
    
    if(books) {

      let filterData = books;

      if(search) {
        filterData = filterData.filter((book) => book.volumeInfo.title.toLowerCase().includes(search.toLowerCase()));
      }

      if(category) {
        filterData = filterData.filter((book) => book.volumeInfo.categories.some(cat => cat.includes(category)));
      }

      if(showFavs) {
        filterData = filterData.filter((book) => favs.has(book.id))
      }

      const sorted = [...filterData];

      switch (option){
        case "Precio: Menor a Mayor":
          sorted.sort((a, b) => {
            if(!a.saleInfo.listPrice?.amount && b.saleInfo.listPrice?.amount) return 0;
            if(!a.saleInfo.listPrice?.amount) return 1;
            if(!b.saleInfo.listPrice?.amount) return -1;

            return Number(a.saleInfo.listPrice.amount) - Number(b.saleInfo.listPrice.amount)
          });
        break;
        case "Precio: Mayor a Menor":
          sorted.sort((a, b) => {
            if(!a.saleInfo.listPrice?.amount && b.saleInfo.listPrice?.amount) return 0;
            if(!a.saleInfo.listPrice?.amount) return 1;
            if(!b.saleInfo.listPrice?.amount) return -1;

            return Number(b.saleInfo.listPrice.amount) - Number(a.saleInfo.listPrice.amount)
          });
        break;
        case "Nombre: A-Z":
          sorted.sort((a, b) => {
            return a.volumeInfo.title.toLowerCase().localeCompare(b.volumeInfo.title.toLowerCase())
          });
        break;
        case "Nombre: Z-A":
          sorted.sort((a, b) => {
            return b.volumeInfo.title.toLowerCase().localeCompare(a.volumeInfo.title.toLowerCase())
          });
        break;
      }

      return sorted;

    }

    
},[books, search, category, option, showFavs, favs])


  const fetchBooks = () => {
    setLoading(true)
    setTimeout(()=>{
      setBooks(data)
      if(data) setLoading(false)
        else alert("Any Book was Found")
    }, 1000)
  }

  useEffect(()=>{

  },[cart])


  return (
      <div className={`w-screen h-screen overflow-x-hidden relative grid justify-center mb-4 ${books ? "" : "bg-[url(/background.jpg)]"} bg-no-repeat bg-bottom bg-cover`}>

            {/* cart */}
              
                <Cart cartItem={cart} handleCart={handleCart} setShowCart={setShowCart} showCart={showCart} removeCartItem={removeCartItem} />


              {/* navbar */}

              <Navbar Units={Units} books={books!} cart={cart} favs={favs} setShowCart={setShowCart} setShowFavs={setShowFavs} showCart={showCart}  />

              {/* spinner */}
             <div className={`w-screen flex justify-center pt-30 ${books ? "hidden" : "flex"}`}>
               {
                loading && !filterBooks ? 
                  <Spinner/>
                :
                <></>
              }
             </div>

              {/* switch */}
            {
              books ?
              <div className={`w-screen flex justify-center px-12 items-center h-20 mt-20`}>
                <div className='h-12 flex w-full max-w-[1366px] justify-star'>
                  
                  <div className='h-8 w-64 rounded-xl flex items-center bg-gray-300 gap-2 px-0.5'>

                    <button onClick={()=>setShowFavs(false)} className={`${!showFavs ? "bg-white": "bg-gray-300"} p-1.5 w-full rounded-xl`}>
                      <p className='text-xs text-black font-semibold'>Todos los Libros ({books?.length})</p>
                    </button>

                    <button onClick={()=>setShowFavs(true)} className={`${showFavs ? "bg-white": "bg-gray-300"} p-1.5 rounded-xl w-[80%]`}>
                        <p className='text-xs text-black font-semibold'>Mis Favoritos ({favs.size})</p>
                    </button>
                    
                  </div>
                </div>
              </div>
              :
              null
            }

              {/* filters */}
            {
              books ?
              <div className='w-screen grid justify-center items-center h-20 px-10 mb-30 md:mb-0'>
                  <div className='max-w-[1366px] grid w-screen gap-4 grid-cols-1 md:grid-cols-3 px-10 md:px-4 xl:px-2'>

                      <div className='bg-gray-200 rounded-lg h-9 items-center justify-between px-2 w-full flex'>
                        <div className='text-gray-400 flex gap-4 relative w-full'>
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-search w-4 h-4" aria-hidden="true"><path d="m21 21-4.34-4.34"></path><circle cx="11" cy="11" r="8"></circle></svg>
                        <input onChange={(value)=>setSearch(value.target.value)} value={search} type='search' placeholder='Buscar por nombre...' className='text-sm outline-0 w-full'/>
                        </div>
                      </div>
                      
                        <Dropable handleSelect={handleCategory} options={Categories}/>
                        <Dropable handleSelect={filterPrice} options={Options}/>
                  </div>
              </div>
              :
              null
            }

              {/* books */}
            {
              filterBooks ?
              <BookCard handleCart={handleCart} filterBooks={filterBooks} handleFavs={handleFavs} favs={favs}/>
              :
              null
            }

          {
            /* load button */
            !loading  && !books ?
            <button className='bg-[#305ec4] h-12 flex items-center p-3 rounded-lg text-white font-semibol  justify-center mx-6 self-center cursor-pointer w-64 absolute top-40 place-self-center' onClick={fetchBooks} type='button'>Cargar Libros</button>
            :
            <></>
          }

      </div>
  )
}
