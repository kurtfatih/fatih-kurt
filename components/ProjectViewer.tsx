import { useRef } from 'react'
import {
  Box,
  IconButton,
  Image,
  Modal,
  ModalCloseButton,
  ModalContent,
  ModalOverlay,
} from '@chakra-ui/react'
import { useRouter } from 'next/router'
import { useTranslate } from '../hooks/useTranslate'
import { Icon } from './Icon'

interface ProjectViewerProps {
  title: string
  images: string[]
  index: number
  isOpen: boolean
  onClose: () => void
  onSelect: (index: number) => void
}

export function ProjectViewer({
  title,
  images,
  index,
  isOpen,
  onClose,
  onSelect,
}: ProjectViewerProps) {
  const { locale } = useRouter()
  const labels = useTranslate(locale)('jobs_detail')
  const touch = useRef<{ x: number; y: number } | null>(null)
  const move = (step: number) =>
    onSelect((index + step + images.length) % images.length)

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="full"
      allowPinchZoom
      motionPreset="none"
    >
      <ModalOverlay bg="rgba(5,5,9,0.96)" />
      <ModalContent
        aria-label={title}
        m={0}
        bg="transparent"
        color="white"
        minH="0"
        h="100vh"
        sx={{ '@supports (height: 100dvh)': { height: '100dvh' } }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault()
            move(event.key === 'ArrowRight' ? 1 : -1)
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose()
        }}
      >
        <ModalCloseButton
          aria-label={labels.closeViewer}
          top="8px"
          right="12px"
          w="44px"
          h="44px"
          borderRadius="full"
        />
        <Box
          position="absolute"
          inset={{ base: '58px 0 70px', md: '56px 72px' }}
          display="flex"
          alignItems="center"
          justifyContent="center"
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
          onTouchStart={(event) => {
            const first = event.touches[0]
            touch.current =
              event.touches.length === 1
                ? { x: first.clientX, y: first.clientY }
                : null
          }}
          onTouchEnd={(event) => {
            const start = touch.current
            touch.current = null
            if (!start || images.length < 2) return
            const end = event.changedTouches[0]
            const dx = end.clientX - start.x
            if (
              Math.abs(dx) > 50 &&
              Math.abs(dx) > Math.abs(end.clientY - start.y)
            ) {
              move(dx < 0 ? 1 : -1)
            }
          }}
        >
          <Image
            key={images[index]}
            className="viewerImage"
            src={images[index]}
            alt={`${title} — ${index + 1}`}
            maxW="100%"
            maxH="100%"
            objectFit="contain"
            draggable={false}
          />
        </Box>
        <Box
          position="absolute"
          bottom="22px"
          alignSelf="center"
          fontSize="14px"
          aria-live="polite"
          aria-atomic="true"
        >
          {index + 1} / {images.length}
        </Box>
        {images.length > 1 &&
          [-1, 1].map((step) => (
            <IconButton
              key={step}
              aria-label={step < 0 ? labels.previousImage : labels.nextImage}
              icon={<Icon name={step < 0 ? 'previous' : 'next'} size={24} />}
              onClick={() => move(step)}
              position="absolute"
              left={step < 0 ? '12px' : undefined}
              right={step > 0 ? '12px' : undefined}
              bottom={{ base: '10px', md: 'calc(50% - 22px)' }}
              w="44px"
              h="44px"
              borderRadius="full"
              variant="ghost"
              colorScheme="whiteAlpha"
              color="white"
              bg="whiteAlpha.200"
            />
          ))}
      </ModalContent>
    </Modal>
  )
}
