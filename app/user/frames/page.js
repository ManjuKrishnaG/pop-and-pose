'use client'
import { useRouter } from 'next/navigation'

const frames = [
  { id: 1, img: '/frames/frame1.webp' },
  { id: 2, img: '/frames/frame2.webp' },
  { id: 3, img: '/frames/frame3.webp' },
  { id: 4, img: '/frames/frame4.webp' },
  { id: 5, img: '/frames/frame5.webp' }
]

export default function FramesPage() {
  const router = useRouter()

  return (
    <main className="min-h-screen flex justify-center bg-black">
      {/* Mobile UI Container */}
      <div className="w-[390px] min-h-screen bg-black">

        {/* Header */}
        <div className="bg-gradient-to-b from-red-500 to-red-700 py-6 text-center">
          <h1 className="text-yellow-400 font-extrabold text-2xl leading-tight">
            PICK YOUR EPIC
            <br />
            MOVIE SCENE!
          </h1>
        </div>

        {/* Frames */}
        <div className="flex flex-col">
          {frames.map((frame) => (
            <div
              key={frame.id}
              className="cursor-pointer active:scale-[0.98] transition"
              onClick={() => router.push(`/user/editor/${frame.id}`)}
            >
              <img
                src={frame.img}
                alt="frame"
                className="w-full block"
              />
            </div>
          ))}
        </div>

      </div>
    </main>
  )
}
