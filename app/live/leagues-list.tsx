"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"

type League = {
  id: string
  name: string
  logo?: string | null
}

export function LeaguesList() {
  const [leagues, setLeagues] = useState<League[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchLeagues = async () => {
      setLoading(true)
      const { data, error } = await supabase.from("leagues").select("*")
      if (!error && data) {
        setLeagues(data)
      }
      setLoading(false)
    }
    fetchLeagues()
  }, [])

  return (
    <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
      {loading
        ? Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-850 rounded-lg shadow p-4 flex flex-col items-center animate-pulse space-y-2"
            >
              <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-full" />
              <div className="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded" />
            </div>
          ))
        : leagues.map((league) => (
            <div
              key={league.id}
              className="bg-white dark:bg-gray-900 rounded-lg shadow p-6 flex flex-col items-center gap-2"
            >
              {league.logo ? (
                <img
                  src={league.logo}
                  alt={`${league.name} logo`}
                  className="w-16 h-16 object-contain rounded-full mb-2"
                />
              ) : (
                <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center mb-2">
                  <span className="text-lg font-semibold text-gray-500">?</span>
                </div>
              )}
              <div className="text-base font-semibold text-center">{league.name}</div>
            </div>
          ))}
    </div>
  )
}