"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Navigation, ZoomIn, ZoomOut, Layers, Star, Bed, Wifi, Sofa, Move } from "lucide-react"
import { ListingCard } from "./listing-card"

interface Listing {
  id: string
  title: string
  description: string
  price: number
  location: string
  rooms: number
  furniture: boolean
  internet: boolean
  rating: number
  reviews: number
  images: string[]
  priceRange: string
  style: string
  landlord: {
    name: string
    phone: string
    email: string
    avatar?: string
    verified: boolean
  }
  features: string[]
  availableFrom: string
  maxOccupants: number
  area: number
  floor: number
  totalFloors: number
  deposit: number
  utilities: boolean
  parking: boolean
  pets: boolean
  smoking: boolean
  nearbyUniversities: string[]
  transportation: string[]
  coordinates?: { lat: number; lng: number }
}

interface MapViewProps {
  listings: Listing[]
  onListingSelect: (listing: Listing) => void
}

// Mock coordinates for listings (in a real app, these would come from geocoding)
const mockCoordinates = [
  { lat: 55.7558, lng: 37.6176 }, // Moscow center
  { lat: 55.7387, lng: 37.6032 }, // Student area
  { lat: 55.7558, lng: 37.6376 }, // New district
  { lat: 55.7658, lng: 37.6076 }, // Near metro
  { lat: 55.7458, lng: 37.6276 }, // Business center
  { lat: 55.7358, lng: 37.6476 }, // Park area
]

export function MapView({ listings, onListingSelect }: MapViewProps) {
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null)
  const [mapCenter, setMapCenter] = useState({ lat: 55.7558, lng: 37.6176 })
  const [zoomLevel, setZoomLevel] = useState(12)
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [showSatellite, setShowSatellite] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })

  // Add coordinates to listings with more spread
  const listingsWithCoords = listings.map((listing, index) => ({
    ...listing,
    coordinates: listing.coordinates || {
      lat: 55.7558 + (Math.random() - 0.5) * 0.1,
      lng: 37.6176 + (Math.random() - 0.5) * 0.1,
    },
  }))

  // Get user location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          setUserLocation({ lat: latitude, lng: longitude })
        },
        (error) => {
          console.log("Geolocation error:", error)
        },
      )
    }
  }, [])

  const handleMarkerClick = (listing: Listing) => {
    setSelectedListing(listing)
    onListingSelect(listing)
  }

  const centerOnUser = () => {
    if (userLocation) {
      setMapCenter(userLocation)
      setZoomLevel(15)
    }
  }

  const zoomIn = () => setZoomLevel(Math.min(zoomLevel + 1, 18))
  const zoomOut = () => setZoomLevel(Math.max(zoomLevel - 1, 8))

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setDragStart({ x: e.clientX, y: e.clientY })
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      const deltaX = e.clientX - dragStart.x
      const deltaY = e.clientY - dragStart.y

      // Update map center based on drag
      setMapCenter((prev) => ({
        lat: prev.lat - deltaY * 0.0001,
        lng: prev.lng - deltaX * 0.0001,
      }))

      setDragStart({ x: e.clientX, y: e.clientY })
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
      {/* Map Container */}
      <div className="lg:col-span-2 relative">
        <Card className="h-full overflow-hidden">
          <div
            className="relative h-full bg-gradient-to-br from-slate-800/10 via-background to-slate-700/10 cursor-move"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            <div
              className={`absolute inset-0 ${
                showSatellite
                  ? "bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900"
                  : "bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200 dark:from-slate-800 dark:via-slate-700 dark:to-slate-900"
              }`}
            >
              {/* Grid overlay for map feel */}
              <div className="absolute inset-0 opacity-20">
                <div
                  className="w-full h-full"
                  style={{
                    backgroundImage: `
                      linear-gradient(rgba(51, 65, 85, 0.3) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(51, 65, 85, 0.3) 1px, transparent 1px)
                    `,
                    backgroundSize: "40px 40px",
                  }}
                />
              </div>

              {/* Street lines with dark blue theme */}
              <svg className="absolute inset-0 w-full h-full opacity-30">
                <path d="M0,100 Q200,50 400,100 T800,100" stroke="rgb(51, 65, 85)" strokeWidth="3" fill="none" />
                <path d="M100,0 Q150,200 200,400 T300,600" stroke="rgb(51, 65, 85)" strokeWidth="3" fill="none" />
                <path d="M0,300 Q300,250 600,300 T1200,300" stroke="rgb(51, 65, 85)" strokeWidth="3" fill="none" />
                <path d="M200,0 Q250,150 300,300 T400,600" stroke="rgb(51, 65, 85)" strokeWidth="2" fill="none" />
              </svg>
            </div>

            {listingsWithCoords.map((listing, index) => {
              const x = 15 + (index % 4) * 20 + Math.sin(index) * 15
              const y = 15 + Math.floor(index / 4) * 20 + Math.cos(index) * 15
              return (
                <button
                  key={listing.id}
                  onClick={() => handleMarkerClick(listing)}
                  className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 hover:scale-125 hover:z-30 ${
                    selectedListing?.id === listing.id ? "z-20 scale-125" : "z-10"
                  }`}
                  style={{
                    left: `${Math.max(10, Math.min(90, x))}%`,
                    top: `${Math.max(10, Math.min(90, y))}%`,
                  }}
                >
                  <div
                    className="relative animate-in zoom-in duration-500"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div
                      className={`w-10 h-10 rounded-full border-3 border-white shadow-xl flex items-center justify-center text-white text-xs font-bold transition-all duration-300 ${
                        listing.priceRange === "cheap"
                          ? "bg-gradient-to-br from-green-500 to-green-600 hover:from-green-400 hover:to-green-500"
                          : listing.priceRange === "medium"
                            ? "bg-gradient-to-br from-slate-600 to-slate-700 hover:from-slate-500 hover:to-slate-600"
                            : "bg-gradient-to-br from-slate-800 to-slate-900 hover:from-slate-700 hover:to-slate-800"
                      }`}
                    >
                      ${Math.floor(listing.price / 100)}
                    </div>
                    {selectedListing?.id === listing.id && (
                      <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 animate-in slide-in-from-top duration-200">
                        <div className="w-0 h-0 border-l-4 border-r-4 border-t-6 border-transparent border-t-white shadow-lg" />
                      </div>
                    )}
                    <div className="absolute inset-0 rounded-full bg-white/20 animate-ping" />
                  </div>
                </button>
              )
            })}

            {/* User Location Marker */}
            {userLocation && (
              <div
                className="absolute transform -translate-x-1/2 -translate-y-1/2 z-30"
                style={{ left: "50%", top: "50%" }}
              >
                <div className="w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow-lg animate-pulse" />
                <div className="absolute inset-0 w-4 h-4 bg-blue-600 rounded-full animate-ping opacity-30" />
              </div>
            )}

            {/* Map Controls */}
            <div className="absolute top-4 right-4 flex flex-col gap-2">
              <Button size="sm" variant="secondary" onClick={zoomIn} className="w-10 h-10 p-0">
                <ZoomIn className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="secondary" onClick={zoomOut} className="w-10 h-10 p-0">
                <ZoomOut className="h-4 w-4" />
              </Button>
              <Button
                size="sm"
                variant={showSatellite ? "default" : "secondary"}
                onClick={() => setShowSatellite(!showSatellite)}
                className="w-10 h-10 p-0"
              >
                <Layers className="h-4 w-4" />
              </Button>
              {userLocation && (
                <Button size="sm" variant="secondary" onClick={centerOnUser} className="w-10 h-10 p-0">
                  <Navigation className="h-4 w-4" />
                </Button>
              )}
            </div>

            <div className="absolute bottom-4 left-4 bg-white/95 dark:bg-slate-800/95 rounded-lg p-3 shadow-xl backdrop-blur-sm border border-slate-200 dark:border-slate-700">
              <div className="text-xs font-medium mb-2 text-slate-800 dark:text-slate-200">Цены за месяц</div>
              <div className="flex flex-col gap-1 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-gradient-to-br from-green-500 to-green-600 rounded-full shadow-sm" />
                  <span className="text-slate-700 dark:text-slate-300">$180-400 (Дешевые)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-gradient-to-br from-slate-600 to-slate-700 rounded-full shadow-sm" />
                  <span className="text-slate-700 dark:text-slate-300">$400-700 (Средние)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-gradient-to-br from-slate-800 to-slate-900 rounded-full shadow-sm" />
                  <span className="text-slate-700 dark:text-slate-300">$700+ (Дорогие)</span>
                </div>
              </div>
              <div className="mt-2 pt-2 border-t border-slate-200 dark:border-slate-600 flex items-center gap-1 text-slate-600 dark:text-slate-400">
                <Move className="h-3 w-3" />
                <span className="text-xs">Перетащите карту</span>
              </div>
            </div>

            {/* Zoom Level Indicator */}
            <div className="absolute bottom-4 right-4 bg-white/90 dark:bg-gray-800/90 rounded-lg px-2 py-1 text-xs">
              Zoom: {zoomLevel}
            </div>
          </div>
        </Card>
      </div>

      {/* Listing Details Sidebar */}
      <div className="space-y-4 overflow-y-auto">
        {selectedListing ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Выбранное объявление</h3>
              <Button variant="ghost" size="sm" onClick={() => setSelectedListing(null)}>
                ×
              </Button>
            </div>
            <ListingCard listing={selectedListing} />
          </div>
        ) : (
          <Card>
            <CardContent className="p-6 text-center">
              <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Выберите объявление на карте</h3>
              <p className="text-sm text-muted-foreground">
                Кликните на маркер, чтобы увидеть подробную информацию об объявлении
              </p>
            </CardContent>
          </Card>
        )}

        {/* Quick Filters for Map */}
        <Card>
          <CardContent className="p-4">
            <h4 className="font-medium mb-3">Быстрые фильтры</h4>
            <div className="space-y-2">
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                  <Bed className="h-3 w-3 mr-1" />1 комната
                </Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                  <Wifi className="h-3 w-3 mr-1" />
                  Wi-Fi
                </Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                  <Sofa className="h-3 w-3 mr-1" />
                  Мебель
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Nearby Listings */}
        <Card>
          <CardContent className="p-4">
            <h4 className="font-medium mb-3">Рядом с вами</h4>
            <div className="space-y-3">
              {listingsWithCoords.slice(0, 3).map((listing) => (
                <div
                  key={listing.id}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                  onClick={() => handleMarkerClick(listing)}
                >
                  <img
                    src={listing.images[0] || "/placeholder.svg"}
                    alt={listing.title}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm line-clamp-1">{listing.title}</div>
                    <div className="text-xs text-muted-foreground line-clamp-1">{listing.location}</div>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs">{listing.rating}</span>
                      <span className="text-xs font-medium text-primary">${listing.price}/мес</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
