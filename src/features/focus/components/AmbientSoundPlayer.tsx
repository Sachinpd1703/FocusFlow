"use client"

import { Volume2, VolumeX, CloudRain, Waves, Trees, Radio } from "lucide-react"
import { AmbientSound } from "../types"

interface Props {
  activeSound: AmbientSound
  volume: number
  onSelectSound: (sound: AmbientSound) => void
  onChangeVolume: (volume: number) => void
}

export default function AmbientSoundPlayer({
  activeSound,
  volume,
  onSelectSound,
  onChangeVolume,
}: Props) {
  return (
    <div className="w-full max-w-lg mx-auto bg-[#FAF6F0] border border-amber-900/10 rounded-3xl p-4 sm:p-5 shadow-xs space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-xl bg-blue-500/15 flex items-center justify-center">
            <Volume2 className="w-4 h-4 text-blue-600" />
          </div>
          <span className="text-xs font-extrabold text-[#241C14] uppercase tracking-wider">
            Ambient Background Sound
          </span>
        </div>

        {/* Volume Slider */}
        {activeSound !== "OFF" && (
          <div className="flex items-center gap-2">
            <VolumeX className="w-3.5 h-3.5 text-[#8C5217]" />
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => onChangeVolume(parseFloat(e.target.value))}
              className="w-20 accent-[#D99A43] cursor-pointer h-1.5 rounded-lg bg-[#F5EAD9]"
            />
            <Volume2 className="w-3.5 h-3.5 text-[#8C5217]" />
          </div>
        )}
      </div>

      {/* Sound Pills Selector */}
      <div className="grid grid-cols-5 gap-1.5">
        {[
          { id: "OFF", label: "Off", icon: VolumeX },
          { id: "RAIN", label: "Rain", icon: CloudRain },
          { id: "OCEAN", label: "Ocean", icon: Waves },
          { id: "WHITE_NOISE", label: "Noise", icon: Radio },
          { id: "FOREST", label: "Forest", icon: Trees },
        ].map((item) => {
          const Icon = item.icon
          const isActive = activeSound === item.id
          return (
            <button
              key={item.id}
              onClick={() => onSelectSound(item.id as AmbientSound)}
              className={`flex flex-col items-center justify-center gap-1 p-2 rounded-2xl border text-xs font-bold transition-all ${
                isActive
                  ? "bg-gradient-to-r from-[#D99A43] to-[#8C5217] text-white border-transparent shadow-xs"
                  : "bg-[#F5EAD9]/50 border-amber-900/10 text-[#241C14] hover:bg-[#F5EAD9]"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-[10px] truncate w-full text-center">{item.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
