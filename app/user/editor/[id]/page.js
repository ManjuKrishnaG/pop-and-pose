// 'use client'
// import { useRef, useState, useEffect } from 'react'
// import { useParams } from 'next/navigation'

// const HOLE_CONFIG = {
  
//   1: { top: 44, left: 12, width: 18, height: 13, borderRadius: '50%' },
//   2: { top: 50, left: 23, width: 10, height: 7, borderRadius: '50%' },
//   3: { top: 44, left: 68, width: 10, height: 7, borderRadius: '50%' },
//   4: { top: 47, left: 15, width: 23, height: 12, borderRadius: '50%' },
//   5: { top: 42, left: 67, width: 12, height: 7, borderRadius: '50%' }
// }

// export default function EditorPage() {
//   const { id } = useParams()

//   const videoRef = useRef(null)
//   const canvasRef = useRef(null)
//   const containerRef = useRef(null)
//   const holeRef = useRef(null)

//   const [cameraOn, setCameraOn] = useState(false)
//   const [captured, setCaptured] = useState(false)
//   const [finalImage, setFinalImage] = useState(null)
//   const [stream, setStream] = useState(null)

//   const frameSrc = `/editor-frames/${id}.webp`
//   const hole = HOLE_CONFIG[Number(id)] || HOLE_CONFIG[1]


//   // Start camera
//   const startCamera = async () => {
//     try {
//       const mediaStream = await navigator.mediaDevices.getUserMedia({
//         video: { facingMode: "user" }
//       })
//       setStream(mediaStream)
//       setCameraOn(true)
//     } catch {
//       alert("Please allow camera access")
//     }
//   }

//   useEffect(() => {
//   if (videoRef.current && stream) {
//     const video = videoRef.current
//     video.srcObject = stream

//     video.onloadedmetadata = () => {
//       video.play()
//     }
//   }
// }, [stream])


//   // 🔥 FIXED CAPTURE
//  const capture = async () => {
//   const video = videoRef.current
//   if (!video || !video.videoWidth) {
//     alert("Camera not ready")
//     return
//   }

//   const canvas = canvasRef.current
//   const ctx = canvas.getContext("2d")

//   const frame = new Image()
//   frame.src = frameSrc

//   await new Promise((resolve) => {
//     frame.onload = resolve
//   })

//   const width = frame.naturalWidth
//   const height = frame.naturalHeight

//   canvas.width = width
//   canvas.height = height

//   const holeX = (hole.left / 100) * width
//   const holeY = (hole.top / 100) * height
//   const holeW = (hole.width / 100) * width
//   const holeH = (hole.height / 100) * height

//   ctx.save()

//   // Oval clip
//   ctx.beginPath()
//   ctx.ellipse(
//     holeX + holeW / 2,
//     holeY + holeH / 2,
//     holeW / 2,
//     holeH / 2,
//     0,
//     0,
//     Math.PI * 2
//   )
//   ctx.clip()

//   // === OBJECT-COVER LOGIC ===

//   const videoRatio = video.videoWidth / video.videoHeight
//   const holeRatio = holeW / holeH

//   let drawWidth, drawHeight, offsetX, offsetY

//   if (videoRatio > holeRatio) {
//     // Video wider → crop sides
//     drawHeight = holeH
//     drawWidth = holeH * videoRatio
//     offsetX = -(drawWidth - holeW) / 2
//     offsetY = 0
//   } else {
//     // Video taller → crop top/bottom
//     drawWidth = holeW
//     drawHeight = holeW / videoRatio
//     offsetX = 0
//     offsetY = -(drawHeight - holeH) / 2
//   }

//   // Mirror front camera
//   ctx.translate(holeX + holeW, holeY)
//   ctx.scale(-1, 1)

//   ctx.drawImage(
//     video,
//     0,
//     0,
//     video.videoWidth,
//     video.videoHeight,
//     offsetX,
//     offsetY,
//     drawWidth,
//     drawHeight
//   )

//   ctx.restore()

//   // Draw frame on top
//   ctx.drawImage(frame, 0, 0, width, height)

//   const final = canvas.toDataURL("image/png")
//   setFinalImage(final)
//   setCaptured(true)

//   stream?.getTracks().forEach(track => track.stop())
//   setStream(null)
// }




//   const download = () => {
//     const a = document.createElement('a')
//     a.href = finalImage
//     a.download = 'my-epic-scene.png'
//     a.click()
//   }

//   return (
//     <main className="min-h-screen flex justify-center bg-black">
//       <div
//         ref={containerRef}
//         className="w-[390px] aspect-[9/16] relative bg-black overflow-hidden"
//       >
//         {!captured && (
//           <>
//             {!cameraOn && (
//               <>
//                 <img
//                   src={frameSrc}
//                   className="absolute inset-0 w-full h-full object-contain z-10"
//                 />
//                 <div
//                   onClick={startCamera}
//                   className="absolute inset-0 flex items-center justify-center 
//                   bg-black/40 text-white font-bold text-lg cursor-pointer z-20"
//                 >
//                   Tap anywhere to capture
//                 </div>
//               </>
//             )}

//             {cameraOn && (
//               <>
//                 {/* Camera */}
//                 <div
//                   ref={holeRef}
//                   className="absolute overflow-hidden z-20"
//                   style={{
//                     top: `${hole.top}%`,
//                     left: `${hole.left}%`,
//                     width: `${hole.width}%`,
//                     height: `${hole.height}%`,
//                     borderRadius: hole.borderRadius
//                   }}
//                 >
//                   <video
//                     ref={videoRef}
//                     autoPlay
//                     playsInline
//                     muted
//                     className="w-full h-full object-cover"
//                   />
//                 </div>

//                 {/* Frame */}
//                 <img
//                   src={frameSrc}
//                   className="absolute inset-0 w-full h-full object-contain z-10 pointer-events-none"
//                 />

//                 <button
//                   onClick={capture}
//                   className="absolute bottom-6 left-1/2 -translate-x-1/2 
//                   bg-red-600 px-6 py-3 rounded-full text-white font-bold z-30"
//                 >
//                   Capture
//                 </button>
//               </>
//             )}
//           </>
//         )}

//         {captured && (
//           <>
//             <img
//               src={finalImage}
//               className="absolute inset-0 w-full h-full object-contain"
//             />
//             <button
//               onClick={download}
//               className="absolute bottom-6 left-1/2 -translate-x-1/2 
//               bg-green-600 px-8 py-3 rounded-full text-white font-bold"
//             >
//               Download Now
//             </button>
//           </>
//         )}

//         <canvas ref={canvasRef} className="hidden" />
//       </div>
//     </main>
//   )
// }

'use client'
import { useRef, useState, useEffect } from 'react'
import { useParams } from 'next/navigation'

const HOLE_CONFIG = {
  
  1: { top: 23,   left: 13,   width: 20,   height: 80, previewSize: 25  },
  // 2: { top: 20.8, left: 26.1, width: 36.1, height: 69.2 },
  2: { top: 42.8, left: 20.1, width: 15.1, height: 40.2, previewSize: 15 },
  3: { top: 25,   left: 68,   width: 20,   height: 50, previewSize: 25   },
  4: { top: 47,   left: 15,   width: 23,   height: 12, previewSize: 30   },
  5: { top: 42,   left: 67,   width: 12,   height: 7, previewSize: 30    },
}

export default function EditorPage() {
  const { id } = useParams()

  const videoRef     = useRef(null)
  const canvasRef    = useRef(null)
  const containerRef = useRef(null)

  const [cameraOn,   setCameraOn]   = useState(false)
  const [captured,   setCaptured]   = useState(false)
  const [finalImage, setFinalImage] = useState(null)
  const [stream,     setStream]     = useState(null)

  const frameSrc = `/editor-frames/${id}.webp`
  const hole     = HOLE_CONFIG[Number(id)] || HOLE_CONFIG[1]

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' }
      })
      setStream(mediaStream)
      setCameraOn(true)
    } catch {
      alert('Please allow camera access')
    }
  }

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream
      videoRef.current.onloadedmetadata = () => videoRef.current.play()
    }
  }, [stream])

  useEffect(() => {
    return () => stream?.getTracks().forEach(t => t.stop())
  }, [stream])

  const capture = async () => {
    const video = videoRef.current
    if (!video || !video.videoWidth) { alert('Camera not ready'); return }

    const frame = new Image()
    frame.src = frameSrc
    await new Promise(res => { frame.onload = res })

    const fw = frame.naturalWidth
    const fh = frame.naturalHeight

    const hX = (hole.left   / 100) * fw
    const hY = (hole.top    / 100) * fh
    const hW = (hole.width  / 100) * fw
    const hH = (hole.height / 100) * fh
    const cX = hX + hW / 2
    const cY = hY + hH / 2
    const rX = hW / 2
    const rY = hH / 2

    const canvas = canvasRef.current
    canvas.width  = fw
    canvas.height = fh
    const ctx = canvas.getContext('2d')

    ctx.drawImage(frame, 0, 0, fw, fh)

    ctx.save()
    ctx.globalCompositeOperation = 'destination-out'
    ctx.beginPath()
    ctx.ellipse(cX, cY, rX, rY, 0, 0, Math.PI * 2)
    ctx.fillStyle = 'rgba(0,0,0,1)'
    ctx.fill()
    ctx.restore()

    const vRatio = video.videoWidth / video.videoHeight
    const hRatio = hW / hH
    let drawW, drawH, drawX, drawY

    if (vRatio > hRatio) {
      drawH = hH;  drawW = hH * vRatio
      drawX = hX - (drawW - hW) / 2;  drawY = hY
    } else {
      drawW = hW;  drawH = hW / vRatio
      drawX = hX;  drawY = hY - (drawH - hH) / 2
    }

    const off = document.createElement('canvas')
    off.width  = fw
    off.height = fh
    const offCtx = off.getContext('2d')
    offCtx.save()
    offCtx.translate(cX * 2, 0)
    offCtx.scale(-1, 1)
    offCtx.drawImage(video, 0, 0, video.videoWidth, video.videoHeight, drawX, drawY, drawW, drawH)
    offCtx.restore()

    ctx.save()
    ctx.globalCompositeOperation = 'destination-over'
    ctx.beginPath()
    ctx.ellipse(cX, cY, rX, rY, 0, 0, Math.PI * 2)
    ctx.clip()
    ctx.drawImage(off, 0, 0)
    ctx.restore()

    const final = canvas.toDataURL('image/png')
    setFinalImage(final)
    setCaptured(true)
    stream?.getTracks().forEach(t => t.stop())
    setStream(null)
  }

  const download = () => {
    const a = document.createElement('a')
    a.href = finalImage
    a.download = 'my-epic-scene.png'
    a.click()
  }

  const retake = () => {
    setCaptured(false)
    setFinalImage(null)
    setCameraOn(false)
  }

  return (
    <main className="min-h-screen flex justify-center bg-black">
      <div
        ref={containerRef}
        className="w-[390px] aspect-[9/16] relative bg-black overflow-hidden"
      >

        {!captured && (
          <>
            {/* Frame — always visible, always z-10 */}
            <img
              src={frameSrc}
              className="absolute inset-0 w-full h-full object-contain pointer-events-none"
              style={{ zIndex: 10 }}
              alt="frame"
            />

            {/* Tap overlay */}
            {!cameraOn && (
              <div
                onClick={startCamera}
                className="absolute inset-0 flex items-center justify-center
                  bg-black/50 text-white font-bold text-lg cursor-pointer"
                style={{ zIndex: 20 }}
              >
                Tap to capture
              </div>
            )}

            {cameraOn && (
              <>
                {/* Camera preview — clipped to hole shape, sits ABOVE the frame */}
                <div
                  className="absolute overflow-hidden"
                  style={{
                    top:          `${hole.top}%`,
                    left:         `${hole.left}%`,
                    width:        `${hole.previewSize}%`,
                    height:       `${hole.previewSize}%`,
                    borderRadius: '50%',
                    zIndex:       20,   // above frame (z-10)
                  }}
                >
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover"
                    style={{ transform: 'scaleX(-1)' }}
                  />
                </div>

                <button
                  onClick={capture}
                  className="absolute bottom-6 left-1/2 -translate-x-1/2
                    bg-red-600 px-8 py-3 rounded-full text-white font-bold text-lg
                    active:scale-95 transition shadow-lg"
                  style={{ zIndex: 30 }}
                >
                  📸 Capture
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
              alt="result"
            />
            <div
              className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3"
              style={{ zIndex: 30 }}
            >
              <button
                onClick={retake}
                className="bg-gray-700 px-5 py-3 rounded-full text-white font-bold active:scale-95 transition"
              >
                Retake
              </button>
              <button
                onClick={download}
                className="bg-green-600 px-8 py-3 rounded-full text-white font-bold active:scale-95 transition shadow-lg"
              >
                ⬇ Download
              </button>
            </div>
          </>
        )}

        <canvas ref={canvasRef} className="hidden" />
      </div>
    </main>
  )
}