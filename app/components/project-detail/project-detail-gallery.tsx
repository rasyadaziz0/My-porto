"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel"

export function ProjectDetailGallery({
  images,
  projectTitle,
  imageMissingLabel,
}: {
  images: string[]
  projectTitle: string
  imageMissingLabel: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -18 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45 }}
      className="blueprint-panel group relative overflow-hidden rounded p-4 sm:p-6 border border-[var(--grid-line)] shadow-2xl"
    >
      <div className="crosshair top-2 left-2">+</div>
      <div className="crosshair top-2 right-2">+</div>
      <div className="crosshair bottom-2 left-2">+</div>
      <div className="crosshair bottom-2 right-2">+</div>
      <div className="dimension-tag mb-3">[VIEWPORT // PHYSICAL ASSET RENDER]</div>

      {images.length > 0 ? (
        images.length > 1 ? (
          <Carousel className="w-full">
            <CarouselContent>
              {images.map((imgUrl, idx) => (
                <CarouselItem key={idx}>
                  <div className="relative aspect-video w-full rounded border border-[var(--grid-line)] bg-[var(--panel-bg)]/80 overflow-hidden">
                    <Image
                      src={imgUrl}
                      alt={`Preview ${projectTitle || "project"} ${idx + 1}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      className="object-contain"
                      priority={idx === 0}
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="absolute top-1/2 left-4 right-4 flex -translate-y-1/2 justify-between pointer-events-auto">
              <CarouselPrevious className="relative left-0 top-0 translate-y-0 translate-x-0 h-10 w-10 border border-[var(--grid-line)] bg-[var(--blueprint)] text-[var(--signal)] hover:border-[var(--signal)] transition-all" />
              <CarouselNext className="relative right-0 top-0 translate-y-0 translate-x-0 h-10 w-10 border border-[var(--grid-line)] bg-[var(--blueprint)] text-[var(--signal)] hover:border-[var(--signal)] transition-all" />
            </div>
          </Carousel>
        ) : (
          <div className="relative aspect-video w-full rounded border border-[var(--grid-line)] bg-[var(--panel-bg)]/80 overflow-hidden">
            <Image
              src={images[0]}
              alt={`Preview ${projectTitle || "project"}`}
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-contain transition duration-500 group-hover:scale-105"
              priority
            />
          </div>
        )
      ) : (
        <div className="flex aspect-video w-full items-center justify-center rounded border border-[var(--grid-line)] bg-[var(--panel-bg)]/80 font-mono text-sm text-[var(--steel)]">
          [SYSTEM WARNING: {imageMissingLabel}]
        </div>
      )}
    </motion.div>
  )
}
