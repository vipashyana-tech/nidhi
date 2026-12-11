import { useEffect, useRef, useState } from 'react'
import { Html5Qrcode } from 'html5-qrcode'
import { useLanguage } from '../../contexts/LanguageContext'

/** Identificador del contenedor del escaner (fallback html5-qrcode). */
const SCANNER_ID = 'nidhi-qr-reader'

// API nativa BarcodeDetector (Chrome/Android). No esta en los tipos DOM por defecto.
interface NativeBarcodeDetector {
  detect(source: HTMLVideoElement): Promise<Array<{ rawValue: string }>>;
}
interface NativeBarcodeDetectorConstructor {
  new (options?: { formats?: string[] }): NativeBarcodeDetector;
}
type WindowWithBarcodeDetector = Window & {
  BarcodeDetector?: NativeBarcodeDetectorConstructor;
}

/** Indica si el navegador soporta el detector nativo de codigos (Chrome/Android). */
function supportsNativeBarcodeDetector(): boolean {
  return typeof (window as WindowWithBarcodeDetector).BarcodeDetector === 'function'
}

interface QrScannerProps {
  onDetected: (value: string) => void;
  onClose: () => void;
}

/**
 * Escaner de codigos QR mediante la camara del dispositivo.
 *
 * Usa el detector nativo `BarcodeDetector` cuando esta disponible (Chrome/Android,
 * mas fiable) y `html5-qrcode` como respaldo en el resto (iOS/Firefox).
 */
export function QrScanner({ onDetected, onClose }: QrScannerProps) {
  const { t } = useLanguage()
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const onDetectedRef = useRef(onDetected)
  const detectedRef = useRef(false)
  const [error, setError] = useState<string | null>(null)

  onDetectedRef.current = onDetected

  useEffect(() => {
    let cancelled = false
    let raf = 0
    let stream: MediaStream | null = null
    let html5Scanner: Html5Qrcode | null = null

    const cleanup = () => {
      cancelled = true
      window.cancelAnimationFrame(raf)
      if (stream) {
        stream.getTracks().forEach((track) => track.stop())
        stream = null
      }
      if (html5Scanner) {
        html5Scanner
          .stop()
          .then(() => html5Scanner?.clear())
          .catch(() => undefined)
      }
    }

    if (supportsNativeBarcodeDetector()) {
      // Camino nativo: getUserMedia + BarcodeDetector.
      void (async () => {
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'environment' },
            audio: false,
          })
          const video = videoRef.current
          if (!video || cancelled) {
            cleanup()
            return
          }
          video.srcObject = stream
          await video.play()

          const Detector = (window as WindowWithBarcodeDetector)
            .BarcodeDetector as NativeBarcodeDetectorConstructor
          const detector = new Detector({ formats: ['qr_code'] })

          const tick = async () => {
            if (cancelled || detectedRef.current) return
            if (video.readyState >= video.HAVE_CURRENT_DATA) {
              try {
                const codes = await detector.detect(video)
                if (codes.length > 0 && !detectedRef.current) {
                  detectedRef.current = true
                  onDetectedRef.current(codes[0].rawValue)
                  return
                }
              } catch {
                // Sin codigo legible; reintentar en el siguiente fotograma.
              }
            }
            raf = window.requestAnimationFrame(tick)
          }
          raf = window.requestAnimationFrame(tick)
        } catch {
          if (!cancelled) setError(t('home.scanError'))
        }
      })()
    } else {
      // Respaldo: html5-qrcode (iOS/Firefox).
      html5Scanner = new Html5Qrcode(SCANNER_ID)
      html5Scanner
        .start(
          { facingMode: 'environment' },
          { fps: 10, qrbox: { width: 220, height: 220 } },
          (decodedText) => {
            if (!detectedRef.current) {
              detectedRef.current = true
              onDetectedRef.current(decodedText)
            }
          },
          () => undefined,
        )
        .catch(() => {
          if (!cancelled) setError(t('home.scanError'))
        })
    }

    return cleanup
  }, [t])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
      <div className="w-full max-w-sm rounded-2xl bg-brand-900 p-4 shadow-soft">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-bold text-brand-100">{t('home.scanQr')}</h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-brand-300 hover:bg-brand-800"
            aria-label={t('common.cancel')}
          >
            ✕
          </button>
        </div>

        <div className="overflow-hidden rounded-xl bg-black">
          {supportsNativeBarcodeDetector() ? (
            <video
              ref={videoRef}
              className="h-[320px] w-full object-cover"
              playsInline
              muted
              autoPlay
            />
          ) : (
            <div id={SCANNER_ID} className="[&_video]:!h-[320px] [&_video]:!w-full" />
          )}
        </div>

        {error && <p className="mt-3 text-sm text-red-300">{error}</p>}
      </div>
    </div>
  )
}

export default QrScanner

