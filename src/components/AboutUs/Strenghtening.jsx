import optimize from "../../assets/optimize.png";
export default function Strengthening() {
  return (
    <div className='flex flex-col items-center justify-center min-h-screen m-10 p-8 space-y-6'>
      <h1 className='text-[20px] md:text-[25px] lg:text-[35px] text-center font-bold text-gray-800'>
        Strengthening Organizations
      </h1>

      <h2 className=' text-[15px] md:text-[20px] lg:text-[23px] text-center text-gray-600 w-full'>
        At Afenoid, we enhance organizational security and operational resilience through robust standards implementation
      </h2>

      <img src={optimize} alt="optimize-image" className="flex justify-center"/>
    </div>
  )
}

