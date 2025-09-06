"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/components/auth/auth-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Home, LogOut, Search, Filter, MapPin, DollarSign, Moon, Sun, Grid, Map, User, Globe } from "lucide-react"
import { useTheme } from "next-themes"
import { SearchFilters } from "./search-filters"
import { ListingCard } from "./listing-card"
import { MapView } from "./map-view"
import { UserProfile } from "./user-profile"
import { ListingModal } from "./listing-modal"
import { Footer } from "./footer"
import { mockListings } from "@/lib/mock-data"

export function HomePage() {
  const { user, logout, addToSearchHistory, updateCountry } = useAuth()
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [showFilters, setShowFilters] = useState(false)
  const [viewMode, setViewMode] = useState<"grid" | "map" | "profile">("grid")
  const [selectedListing, setSelectedListing] = useState<any>(null)
  const [showCountrySelector, setShowCountrySelector] = useState(false)
  const [filters, setFilters] = useState({
    priceRange: "",
    style: "",
    location: "",
    rooms: "",
    furniture: false,
    internet: false,
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  const filteredListings = mockListings.filter((listing) => {
    const matchesSearch =
      searchQuery === "" ||
      listing.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      listing.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      listing.description.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesPrice = filters.priceRange === "" || listing.priceRange === filters.priceRange
    const matchesStyle = filters.style === "" || listing.style === filters.style
    const matchesLocation =
      filters.location === "" || listing.location.toLowerCase().includes(filters.location.toLowerCase())
    const matchesRooms = filters.rooms === "" || listing.rooms.toString() === filters.rooms
    const matchesFurniture = !filters.furniture || listing.furniture
    const matchesInternet = !filters.internet || listing.internet

    return (
      matchesSearch &&
      matchesPrice &&
      matchesStyle &&
      matchesLocation &&
      matchesRooms &&
      matchesFurniture &&
      matchesInternet
    )
  })

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    if (query.trim()) {
      addToSearchHistory(query.trim())
    }
  }

  const handleCountryChange = (country: string) => {
    updateCountry(country)
    setShowCountrySelector(false)
  }

  const goHome = () => {
    setViewMode("grid")
    setSearchQuery("")
    setFilters({
      priceRange: "",
      style: "",
      location: "",
      rooms: "",
      furniture: false,
      internet: false,
    })
    setShowFilters(false)
  }

  const toggleTheme = () => {
    if (!mounted) return
    const newTheme = theme === "dark" ? "light" : "dark"
    setTheme(newTheme)
    console.log("[v0] Theme changed to:", newTheme)
  }

  if (!mounted) {
    return <div className="min-h-screen bg-background animate-pulse" />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-background to-blue-50 dark:from-purple-950/20 dark:via-background dark:to-blue-950/20">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-gradient-to-r from-purple-500/10 via-card/95 to-blue-500/10 backdrop-blur supports-[backdrop-filter]:bg-card/60 animate-in slide-in-from-top duration-500">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2 animate-in slide-in-from-left duration-500">
            <button
              onClick={goHome}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 rounded-lg p-2 hover:scale-110 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <Home className="h-5 w-5 text-white" />
            </button>
            <button onClick={goHome} className="hover:scale-105 transition-transform duration-200">
              <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                StudentHome
              </h1>
            </button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowCountrySelector(!showCountrySelector)}
              className="ml-2 hover:scale-105 transition-transform duration-200 border-purple-200 hover:border-purple-300 hover:bg-purple-50 dark:hover:bg-purple-950/20"
            >
              <Globe className="h-4 w-4 mr-1 text-purple-600" />
              {user?.country}
            </Button>
            {showCountrySelector && (
              <div className="absolute top-full left-0 mt-2 bg-card border border-purple-200 rounded-lg shadow-xl p-2 z-50 animate-in slide-in-from-top duration-200">
                {["Россия", "Украина", "Беларусь", "Казахстан", "Польша", "Чехия", "Германия"].map((country) => (
                  <button
                    key={country}
                    onClick={() => handleCountryChange(country)}
                    className="block w-full text-left px-3 py-2 hover:bg-gradient-to-r hover:from-purple-50 hover:to-blue-50 dark:hover:from-purple-950/20 dark:hover:to-blue-950/20 rounded text-sm transition-all duration-200"
                  >
                    {country}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center space-x-2 animate-in slide-in-from-right duration-500">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              className="hover:scale-110 transition-all duration-300 hover:rotate-180 bg-gradient-to-r from-yellow-100 to-blue-100 hover:from-yellow-200 hover:to-blue-200 dark:from-yellow-900/20 dark:to-blue-950/20 dark:hover:from-yellow-800/30 dark:hover:to-blue-800/30 border border-yellow-200 dark:border-yellow-800"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-yellow-600" />
              ) : (
                <Moon className="h-4 w-4 text-blue-600" />
              )}
            </Button>
            <span className="text-sm text-muted-foreground hidden sm:block bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent font-medium">
              {user?.email}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={logout}
              className="hover:scale-105 transition-transform duration-200 bg-gradient-to-r from-red-50 to-pink-50 hover:from-red-100 hover:to-pink-100 border-red-200 hover:border-red-300 dark:from-red-950/20 dark:to-pink-950/20"
            >
              <LogOut className="h-4 w-4 sm:mr-2 text-red-600" />
              <span className="hidden sm:inline text-red-600">Выйти</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section with Search */}
      {viewMode !== "profile" && (
        <section className="bg-gradient-to-br from-purple-100/50 via-background to-blue-100/50 dark:from-purple-950/30 dark:via-background dark:to-blue-950/30 py-12 animate-in fade-in duration-700">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center space-y-6">
  <h2 className="text-4xl font-bold text-balance animate-in slide-in-from-bottom duration-700 delay-100 bg-gradient-to-r from-purple-600 via-blue-600 to-teal-600 bg-clip-text text-transparent">
    Найди идеальное жилье для учебы
  </h2>
  <p className="text-xl text-muted-foreground text-pretty animate-in slide-in-from-bottom duration-700 delay-200">
    Тысячи проверенных объявлений от надежных арендодателей
  </p>

  {/* Search Bar */}
  <div className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto animate-in slide-in-from-bottom duration-700 delay-300">
    <div className="relative flex-1">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-purple-500" />
      <Input
        placeholder="Поиск по городу, району или ключевым словам..."
        value={searchQuery}
        onChange={(e) => handleSearch(e.target.value)}
        className="pl-10 h-12 hover:shadow-lg focus:shadow-xl transition-all duration-200 border-purple-200 focus:border-purple-400 hover:border-purple-300"
      />
    </div>
    <Button
      variant={showFilters ? "default" : "outline"}
      onClick={() => setShowFilters(!showFilters)}
      className="h-12 px-6 hover:scale-105 transition-all duration-200 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-lg hover:shadow-xl"
    >
      <Filter className="h-4 w-4 mr-2" />
      Фильтры
      {Object.values(filters).some((v) => v !== "" && v !== false) && (
        <Badge
          variant="secondary"
          className="ml-2 h-5 w-5 p-0 flex items-center justify-center animate-bounce bg-gradient-to-r from-yellow-400 to-orange-400 text-white"
        >
          {Object.values(filters).filter((v) => v !== "" && v !== false).length}
        </Badge>
      )}
    </Button>
  </div>

  {/* Quick Stats */}
  <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground animate-in slide-in-from-bottom duration-700 delay-400">
    <div className="flex items-center gap-1 hover:text-purple-600 transition-colors duration-200 hover:scale-105 px-3 py-2 rounded-full">
      <Home className="h-4 w-4 text-purple-500" />
      <span>{mockListings.length} объявлений</span>
    </div>
    <div className="flex items-center gap-1 hover:text-blue-600 transition-colors duration-200 hover:scale-105 px-3 py-2 rounded-full">
      <MapPin className="h-4 w-4 text-blue-500" />
      <span>25+ городов</span>
    </div>
    <div className="flex items-center gap-1 hover:text-green-600 transition-colors duration-200 hover:scale-105 px-3 py-2 rounded-full">
      <DollarSign className="h-4 w-4 text-green-500" />
      <span>От 180$/месяц</span>
    </div>
  </div>
</div>

          </div>
        </section>
      )}

      {/* Filters Panel */}
      {showFilters && viewMode !== "profile" && (
        <div className="animate-in slide-in-from-top duration-300">
          <SearchFilters filters={filters} setFilters={setFilters} onClose={() => setShowFilters(false)} />
        </div>
      )}

      {/* Results Section */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          {/* Results Header */}
          {viewMode !== "profile" && (
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 animate-in slide-in-from-left duration-500">
              <div>
                <h3 className="text-2xl font-semibold">Найдено {filteredListings.length} объявлений</h3>
                {searchQuery && <p className="text-muted-foreground">по запросу "{searchQuery}"</p>}
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className="hover:scale-105 transition-transform duration-200"
                >
                  <Grid className="h-4 w-4 mr-2" />
                  Сетка
                </Button>
                <Button
                  variant={viewMode === "map" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("map")}
                  className="hover:scale-105 transition-transform duration-200"
                >
                  <Map className="h-4 w-4 mr-2" />
                  Карта
                </Button>
                <Button
                  variant={viewMode === "profile" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("profile")}
                  className="hover:scale-105 transition-transform duration-200"
                >
                  <User className="h-4 w-4 mr-2" />
                  Профиль
                </Button>
              </div>
            </div>
          )}

          {/* Results Content */}
          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredListings.map((listing, index) => (
                <div
                  key={listing.id}
                  className="animate-in slide-in-from-bottom duration-500 hover:scale-[1.02] transition-transform duration-300"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <ListingCard listing={listing} onViewDetails={setSelectedListing} />
                </div>
              ))}
            </div>
          ) : viewMode === "map" ? (
            <div className="animate-in fade-in duration-500">
              <MapView listings={filteredListings} onListingSelect={(listing) => setSelectedListing(listing)} />
            </div>
          ) : (
            <div className="animate-in slide-in-from-right duration-500">
              <UserProfile />
            </div>
          )}

          {filteredListings.length === 0 && viewMode !== "profile" && (
            <div className="text-center space-y-4 py-12 animate-in fade-in duration-500">
              <Search className="h-12 w-12 text-muted-foreground mx-auto animate-pulse" />
              <h3 className="text-lg font-semibold">Ничего не найдено</h3>
              <p className="text-muted-foreground max-w-md mx-auto">Попробуйте изменить параметры поиска или фильтры</p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery("")
                  setFilters({
                    priceRange: "",
                    style: "",
                    location: "",
                    rooms: "",
                    furniture: false,
                    internet: false,
                  })
                }}
                className="hover:scale-105 transition-transform duration-200"
              >
                Сбросить фильтры
              </Button>
            </div>
          )}
        </div>
      </section>

      <Footer />

      {selectedListing && (
        <ListingModal listing={selectedListing} isOpen={!!selectedListing} onClose={() => setSelectedListing(null)} />
      )}
    </div>
  )
}
