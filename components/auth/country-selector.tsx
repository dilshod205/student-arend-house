"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "./auth-provider"
import { Globe, MapPin } from "lucide-react"

const countries = [
  { code: "RU", name: "Россия", flag: "🇷🇺" },
  { code: "UA", name: "Украина", flag: "🇺🇦" },
  { code: "BY", name: "Беларусь", flag: "🇧🇾" },
  { code: "KZ", name: "Казахстан", flag: "🇰🇿" },
  { code: "PL", name: "Польша", flag: "🇵🇱" },
  { code: "CZ", name: "Чехия", flag: "🇨🇿" },
  { code: "DE", name: "Германия", flag: "🇩🇪" },
  { code: "US", name: "США", flag: "🇺🇸" },
]

export function CountrySelector() {
  const [selectedCountry, setSelectedCountry] = useState("")
  const { setCountry, user } = useAuth()

  const handleSubmit = () => {
    if (selectedCountry) {
      setCountry(selectedCountry)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <Card className="border-0 shadow-xl">
          <CardHeader className="text-center space-y-4">
            <div className="bg-primary/10 rounded-full p-4 w-16 h-16 mx-auto flex items-center justify-center">
              <Globe className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-2xl">Добро пожаловать, {user?.email}!</CardTitle>
            <CardDescription>Выберите страну, в которой вы ищете жилье для учебы</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {countries.map((country) => (
                <button
                  key={country.code}
                  onClick={() => setSelectedCountry(country.code)}
                  className={`p-4 rounded-lg border-2 transition-all hover:scale-105 ${
                    selectedCountry === country.code
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <div className="text-2xl mb-2">{country.flag}</div>
                  <div className="text-sm font-medium">{country.name}</div>
                </button>
              ))}
            </div>

            {selectedCountry && (
              <div className="flex items-center justify-center space-x-2 p-4 bg-primary/5 rounded-lg">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="text-sm text-primary font-medium">
                  Выбрана: {countries.find((c) => c.code === selectedCountry)?.name}
                </span>
              </div>
            )}

            <Button onClick={handleSubmit} disabled={!selectedCountry} className="w-full" size="lg">
              Продолжить поиск жилья
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
