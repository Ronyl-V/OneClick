import Link from 'next/link'

const JoinAsPro = () => {
  return (
    <>
    {/* Join as Professional */}
<div className="bg-gradient-to-r from-red-400 to-red-600 text-white py-16 px-6 text-center">
  <h2 className="text-3xl font-bold mb-4">Are You a Skilled Professional?</h2>
  <p className="text-lg max-w-2xl mx-auto mb-6">
    Join OneClick and reach more clients near you. It's free to register and start growing your business today.
  </p>
  <Link href="/register/worker">
    <button className="bg-white text-red-600 font-semibold px-6 py-3 cursor-pointer rounded-md hover:bg-gray-100 transition-all">
      Become a Service Provider
    </button>
  </Link>
</div>

    </>
  )
}

export default JoinAsPro
