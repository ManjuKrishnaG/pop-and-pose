'use client'
import { useRef, useState, useEffect } from 'react'
import { useParams } from 'next/navigation'

const HOLE_CONFIG = {
  1: { top: 55, left: 8, width: 30, height: 25, borderRadius: '50%' },
  2: { top: 50, left: 23, width: 10, height: 7, borderRadius: '50%' }
}

export default function EditorPage() {
  const { id } = useParams()

  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const containerRef = useRef(null)
  const holeRef = useRef(null)

  const [cameraOn, setCameraOn] = useState(false)
  const [captured, setCaptured] = useState(false)
  const [finalImage, setFinalImage] = useState(null)
  const [stream, setStream] = useState(null)

  const frameSrc = `/editor-frames/${id}.webp`
  const hole = HOLE_CONFIG[id] || HOLE_CONFIG[1]

  // Start camera
  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" }
      })
      setStream(mediaStream)
      setCameraOn(true)
    } catch {
      alert("Please allow camera access")
    }
  }

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream
      videoRef.current.play()
    }
  }, [stream])

  // 🔥 FIXED CAPTURE
  const capture = () => {
    const video = videoRef.current
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const frame = new Image()
    frame.src = frameSrc

    frame.onload = () => {
      const naturalW = frame.naturalWidth
      const naturalH = frame.naturalHeight

      canvas.width = naturalW
      canvas.height = naturalH

      const containerRect = containerRef.current.getBoundingClientRect()
      const holeRect = holeRef.current.getBoundingClientRect()

      // Calculate how frame is rendered using object-contain
      const containerRatio = containerRect.width / containerRect.height
      const imageRatio = naturalW / naturalH

      let renderedWidth, renderedHeight, offsetX, offsetY

      if (imageRatio > containerRatio) {
        renderedWidth = containerRect.width
        renderedHeight = containerRect.width / imageRatio
        offsetX = 0
        offsetY = (containerRect.height - renderedHeight) / 2
      } else {
        renderedHeight = containerRect.height
        renderedWidth = containerRect.height * imageRatio
        offsetY = 0
        offsetX = (containerRect.width - renderedWidth) / 2
      }

      const scaleX = naturalW / renderedWidth
      const scaleY = naturalH / renderedHeight

      const holeX =
        (holeRect.left - containerRect.left - offsetX) * scaleX
      const holeY =
        (holeRect.top - containerRect.top - offsetY) * scaleY
      const holeW = holeRect.width * scaleX
      const holeH = holeRect.height * scaleY

      // Clip circle
      ctx.save()
      ctx.beginPath()
      ctx.ellipse(
        holeX + holeW / 2,
        holeY + holeH / 2,
        holeW / 2,
        holeH / 2,
        0,
        0,
        Math.PI * 2
      )
      ctx.clip()

      ctx.drawImage(video, holeX, holeY, holeW, holeH)
      ctx.restore()

      // Draw frame
      ctx.drawImage(frame, 0, 0, naturalW, naturalH)

      const final = canvas.toDataURL('image/png')
      setFinalImage(final)
      setCaptured(true)

      stream?.getTracks().forEach(track => track.stop())
      setStream(null)
    }
  }

  const download = () => {
    const a = document.createElement('a')
    a.href = finalImage
    a.download = 'my-epic-scene.png'
    a.click()
  }

  return (
    <main className="min-h-screen flex justify-center bg-black">
      <div
        ref={containerRef}
        className="w-[390px] aspect-[9/16] relative bg-black overflow-hidden"
      >
        {!captured && (
          <>
            {!cameraOn && (
              <>
                <img
                  src={frameSrc}
                  className="absolute inset-0 w-full h-full object-contain z-10"
                />
                <div
                  onClick={startCamera}
                  className="absolute inset-0 flex items-center justify-center 
                  bg-black/40 text-white font-bold text-lg cursor-pointer z-20"
                >
                  Tap anywhere to capture
                </div>
              </>
            )}

            {cameraOn && (
              <>
                {/* Camera */}
                <div
                  ref={holeRef}
                  className="absolute overflow-hidden z-20"
                  style={{
                    top: `${hole.top}%`,
                    left: `${hole.left}%`,
                    width: `${hole.width}%`,
                    height: `${hole.height}%`,
                    borderRadius: hole.borderRadius
                  }}
                >
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Frame */}
                <img
                  src={frameSrc}
                  className="absolute inset-0 w-full h-full object-contain z-10 pointer-events-none"
                />

                <button
                  onClick={capture}
                  className="absolute bottom-6 left-1/2 -translate-x-1/2 
                  bg-red-600 px-6 py-3 rounded-full text-white font-bold z-30"
                >
                  Capture
                </button>
              </>
            )}
          </>
        )}

        {captured && (
          <>
            <img
              src={finalImage}
              className="absolute inset-0 w-full h-full object-contain"
            />
            <button
              onClick={download}
              className="absolute bottom-6 left-1/2 -translate-x-1/2 
              bg-green-600 px-8 py-3 rounded-full text-white font-bold"
            >
              Download Now
            </button>
          </>
        )}

        <canvas ref={canvasRef} className="hidden" />
      </div>
    </main>
  )
}
