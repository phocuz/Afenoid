
import optimize from "../../assets/optimize.png";
export default function Optimize() {
  return (
    <div className='flex flex-col items-center justify-center min-h-screen m-10 p-8 space-y-6'>
      <h1 className='text-4xl font-bold text-gray-800'>
        Optimize Your Digital Posture
      </h1>

      <h2 className='mt-4 text-lg text-center text-gray-600 max-w-2xl'>
        We transform complex compliance requirements into clear, actionable strategies. Our proven expertise helps you create robust IT systems that set new standards for security and performance.
      </h2>

      <img src={optimize} alt="optimize-image" className="flex justify-center"/>
    </div>
  )
}
