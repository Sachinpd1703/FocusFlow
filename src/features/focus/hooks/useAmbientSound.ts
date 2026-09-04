"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { AmbientSound } from "../types"

export function useAmbientSound() {
  const [activeSound, setActiveSound] = useState<AmbientSound>("OFF")
  const [volume, setVolume] = useState<number>(0.5)

  const audioCtxRef = useRef<AudioContext | null>(null)
  const masterGainRef = useRef<GainNode | null>(null)
  const sourceNodesRef = useRef<Array<AudioNode>>([])

  // Initialize or resume Web Audio Context
  const getAudioContext = useCallback(() => {
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (AudioCtx) {
        audioCtxRef.current = new AudioCtx()
        masterGainRef.current = audioCtxRef.current.createGain()
        masterGainRef.current.gain.value = volume
        masterGainRef.current.connect(audioCtxRef.current.destination)
      }
    }
    if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume()
    }
    return audioCtxRef.current
  }, [volume])

  // Stop active ambient noise nodes
  const stopSound = useCallback(() => {
    sourceNodesRef.current.forEach((node) => {
      try {
        if ("stop" in node && typeof (node as AudioBufferSourceNode).stop === "function") {
          ;(node as AudioBufferSourceNode).stop()
        }
        node.disconnect()
      } catch (e) {
        console.warn(e)
      }
    })
    sourceNodesRef.current = []
  }, [])

  // Create White/Pink Noise Buffer
  const createNoiseBuffer = useCallback((ctx: AudioContext, durationSec = 5) => {
    const bufferSize = ctx.sampleRate * durationSec
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const output = buffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1
    }
    return buffer
  }, [])

  // Start Sound Synthesis based on selection
  const playSound = useCallback((sound: AmbientSound) => {
    stopSound()
    if (sound === "OFF") return

    const ctx = getAudioContext()
    if (!ctx || !masterGainRef.current) return

    const noiseBuffer = createNoiseBuffer(ctx, 4)
    const whiteNoiseSource = ctx.createBufferSource()
    whiteNoiseSource.buffer = noiseBuffer
    whiteNoiseSource.loop = true

    if (sound === "WHITE_NOISE") {
      // Soft Low-pass Filtered White Noise
      const filter = ctx.createBiquadFilter()
      filter.type = "lowpass"
      filter.frequency.value = 1000

      whiteNoiseSource.connect(filter)
      filter.connect(masterGainRef.current)
      whiteNoiseSource.start()
      sourceNodesRef.current.push(whiteNoiseSource, filter)

    } else if (sound === "RAIN") {
      // Rain Synthesis (Filtered noise + gentle modulation)
      const lowpass = ctx.createBiquadFilter()
      lowpass.type = "lowpass"
      lowpass.frequency.value = 1200

      const highpass = ctx.createBiquadFilter()
      highpass.type = "highpass"
      highpass.frequency.value = 400

      whiteNoiseSource.connect(lowpass)
      lowpass.connect(highpass)
      highpass.connect(masterGainRef.current)
      whiteNoiseSource.start()
      sourceNodesRef.current.push(whiteNoiseSource, lowpass, highpass)

    } else if (sound === "OCEAN") {
      // Ocean Waves (Modulated bandpass filter simulating waves coming in and out)
      const filter = ctx.createBiquadFilter()
      filter.type = "lowpass"
      filter.frequency.value = 500

      const lfo = ctx.createOscillator()
      lfo.frequency.value = 0.1 // 10s wave cycle
      const lfoGain = ctx.createGain()
      lfoGain.gain.value = 300

      lfo.connect(lfoGain)
      lfoGain.connect(filter.frequency)

      whiteNoiseSource.connect(filter)
      filter.connect(masterGainRef.current)

      whiteNoiseSource.start()
      lfo.start()
      sourceNodesRef.current.push(whiteNoiseSource, filter, lfo, lfoGain)

    } else if (sound === "FOREST") {
      // Forest Breeze (Filtered soft pink noise)
      const filter = ctx.createBiquadFilter()
      filter.type = "bandpass"
      filter.frequency.value = 800
      filter.Q.value = 1.2

      whiteNoiseSource.connect(filter)
      filter.connect(masterGainRef.current)
      whiteNoiseSource.start()
      sourceNodesRef.current.push(whiteNoiseSource, filter)
    }
  }, [getAudioContext, createNoiseBuffer, stopSound])

  // Handle Sound Choice Change
  const selectSound = useCallback((sound: AmbientSound) => {
    setActiveSound(sound)
    playSound(sound)
  }, [playSound])

  // Handle Volume Change
  const changeVolume = useCallback((newVol: number) => {
    setVolume(newVol)
    if (masterGainRef.current) {
      masterGainRef.current.gain.value = newVol
    }
  }, [])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopSound()
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {})
      }
    }
  }, [stopSound])

  return {
    activeSound,
    volume,
    selectSound,
    changeVolume,
  }
}
