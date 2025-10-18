import type { BookItem } from "../../Types";

type BookCardProps = {
    filterBooks: BookItem[] | undefined,
    favs: Set<string> | undefined,
    handleFavs: ({book}: {book: BookItem})=>void,
    handleCart: ({book}: {book: BookItem})=>void,
  }

export default function BookCard({
    filterBooks,
    handleFavs,
    favs,
    handleCart
  }: BookCardProps) {

  return (
    <div className='w-screen gap-y-4 grid place-items-center items-baseline'>
        <div className='grid gap-6 h-screen grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 max-w-[1366px]'>
          {
             filterBooks && filterBooks.length > 0 ?
             filterBooks.map( e => 
              <div key={e.id} className='border-1 border-[#c0c0c0] max-w-[300px] xl:max-w-full h-140 rounded-xl hover:shadow-2xl delay-150  relative'>
                <div className='absolute bt-red-800 h-12 w-full items-center top-0 z-10 flex justify-between px-3'>
                    <div className='bg-black rounded-lg text-white'>
                      <h2 className='p-2 py-0.5'>{e.volumeInfo.categories}</h2>
                    </div>
                    <button onClick={()=> handleFavs({book: e})} className='bg-white rounded-full p-2 hover:bg-gray-200 cursor-pointer'>
                      {
                        favs && favs.has(e.id) ?
                        <img src="/redHeart.png" alt="" className='w-5' />
                        :
                        <img src="/heart.png" alt="" className='w-5' />
                      }
                    </button>
                </div>
                <div className='shadow-sm'>
                  <img src={e.volumeInfo.imageLinks["thumbnail"]} alt="image" className='w-screen h-50 aspect-video object-left z-0 relative'/>
                </div>
                <div className='w-full p-2 grid'>
                  <p className='text-lg h-14 font-semibold text-gray-800'>{e.volumeInfo.title}</p>
                  <p className='text-lg h-14 text-gray-600'>{e.volumeInfo.authors?.join(", ")}</p>
                  <p className='text-xs h-18'>{!e.volumeInfo.description ? "Sin Descripción" : e.volumeInfo.description?.length > 200 ? e.volumeInfo.description?.split("").slice(0,200).concat("...") : e.volumeInfo.description}</p>
                  <div className='flex gap-1 items-center py-4'>
                      {
                      e.volumeInfo.averageRating ?
                      Array.from({length: Math.floor(Number(e.volumeInfo.averageRating))}).map(((s, i)=>
                        <img src="/filledstar.png" key={Number(s).toString().concat(i.toString())} alt="star" className='w-3 h-3' />
                      ))
                      :
                      <div className='h-3'>
                      </div>
                    }
                  </div>
                  <p className={`text-xl ${e.saleInfo.listPrice ? "text-green-500" : ""} place-self-center`}>{e.saleInfo.listPrice ? "$COP  "+ e.saleInfo.listPrice.amount : "No Disponible"}</p>
                </div>
               {
                e.saleInfo.listPrice?.amount ?
                <button onClick={()=>handleCart({book: e})} className='w-64 bg-gray-950 p-4 rounded-xl flex justify-center place-self-center cursor-pointer hover:bg-gray-800'>
                  <img src="/cartwhite.png" alt="cart" className='w-4' />
                  <p className='text-xs text-white ms-2'>Agregar al Carrito</p>
                </button>
                :
                <div className='w-64 bg-gray-950 p-6 rounded-xl flex justify-center place-self-center cursor-pointer hover:bg-gray-800'></div>
              }
              </div>
            ) 
           :
           filterBooks && favs?.size === 0 ?
           <div className="w-screen justify-center">
              <div className="max-w-[1366px] flex flex-col justify-center text-center place-items-center">
                  <img src="/heart.png" alt="heart-icon" className="w-10" />
                  <h1 className="text-xl font-semibold">No tienes libros favoritos aún</h1>
                  <p className="text-sm">Haz clic en el corazón de un libro para agregarlo a favoritos</p>
              </div>
           </div>
           :
            <div className="w-screen justify-center">
              <div className="max-w-[1366px] flex flex-col justify-center text-center place-items-center">
                  <img src="/vite.svg" alt="icon" className="w-10" />
                  <p className="text-sm">No se encontraron libros favoritos con los filtros seleccionados</p>
              </div>
           </div>
          }
        </div>
    </div>
  )
}
