"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Bed, Wifi, Sofa, Star, Heart, Phone, Mail, Eye, Calendar, Users } from "lucide-react"
import { useState } from "react"
import { useAuth } from "@/components/auth/auth-provider"
import { ListingModal } from "./listing-modal"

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
}

interface ListingCardProps {
  listing: Listing
  onViewDetails?: (listing: Listing) => void
}

export function ListingCard({ listing, onViewDetails }: ListingCardProps) {
  const { isFavorite, addToFavorites, removeFromFavorites, addToViewedListings } = useAuth()
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [showModal, setShowModal] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const isListingFavorite = isFavorite(listing.id)

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev === listing.images.length - 1 ? 0 : prev + 1))
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? listing.images.length - 1 : prev - 1))
  }

  const handleContact = async (type: "phone" | "email") => {
    setIsLoading(true)
    addToViewedListings(listing.id)

    await new Promise((resolve) => setTimeout(resolve, 300))

    if (type === "phone") {
      window.open(`tel:${listing.landlord.phone}`)
    } else {
      window.open(`mailto:${listing.landlord.email}?subject=Интерес к объявлению: ${listing.title}`)
    }
    setIsLoading(false)
  }

  const toggleFavorite = () => {
    if (isListingFavorite) {
      removeFromFavorites(listing.id)
    } else {
      addToFavorites(listing.id)
    }
  }

  const handleViewDetails = () => {
    addToViewedListings(listing.id)
    if (onViewDetails) {
      onViewDetails(listing)
    } else {
      setShowModal(true)
    }
  }

  return (
    <>
      <Card className="group hover:shadow-xl transition-all duration-500 overflow-hidden border-0 shadow-md hover-lift hover:scale-[1.02] bg-card/50 backdrop-blur-sm">
        {/* Image Carousel */}
        <div className="relative h-48 overflow-hidden">
          <img
            src={listing.images[currentImageIndex] || "/placeholder.svg"}
            alt={listing.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />

          {listing.images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 text-white rounded-full w-8 h-8 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-black/70 hover:scale-110 active:scale-95"
              >
                ←
              </button>
              <button
                onClick={nextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 text-white rounded-full w-8 h-8 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-black/70 hover:scale-110 active:scale-95"
              >
                →
              </button>

              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                {listing.images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 hover:scale-125 ${
                      index === currentImageIndex ? "bg-white shadow-lg" : "bg-white/50 hover:bg-white/75"
                    }`}
                  />
                ))}
              </div>
            </>
          )}

          <button
            onClick={toggleFavorite}
            className="absolute top-3 right-3 bg-white/90 rounded-full p-2 hover:bg-white transition-all duration-300 shadow-sm hover:scale-110 active:scale-95 backdrop-blur-sm"
          >
            <Heart
              className={`h-4 w-4 transition-all duration-300 ${isListingFavorite ? "fill-red-500 text-red-500 scale-110" : "text-gray-600 hover:text-red-400"}`}
            />
          </button>

          <div className="absolute top-3 left-3">
            <Badge className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground font-semibold shadow-lg backdrop-blur-sm border-0 hover:scale-105 transition-transform duration-200">
              ${listing.price}/мес
            </Badge>
          </div>

          {listing.landlord.verified && (
            <div className="absolute bottom-3 right-3">
              <Badge
                variant="secondary"
                className="bg-green-100/90 text-green-800 text-xs backdrop-blur-sm border-green-200 animate-pulse"
              >
                ✓ Проверен
              </Badge>
            </div>
          )}
        </div>

        <CardContent className="p-4 space-y-3">
          {/* Title and Rating */}
          <div className="space-y-1">
            <h3 className="font-semibold text-lg line-clamp-1 group-hover:text-primary transition-colors duration-300">
              {listing.title}
            </h3>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 group-hover:scale-110 transition-transform duration-200" />
                <span className="text-sm font-medium">{listing.rating}</span>
                <span className="text-sm text-muted-foreground">({listing.reviews})</span>
              </div>
              <div className="text-xs text-muted-foreground">
                {listing.area}м² • {listing.floor}/{listing.totalFloors} этаж
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-center gap-1 text-muted-foreground group-hover:text-foreground transition-colors duration-300">
            <MapPin className="h-4 w-4" />
            <span className="text-sm line-clamp-1">{listing.location}</span>
          </div>

          {/* Description */}
          <p className="text-sm text-muted-foreground line-clamp-2 group-hover:text-foreground/80 transition-colors duration-300">
            {listing.description}
          </p>

          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="text-xs hover:bg-secondary/80 transition-colors duration-200">
              <Bed className="h-3 w-3 mr-1" />
              {listing.rooms} комн.
            </Badge>
            <Badge variant="secondary" className="text-xs hover:bg-secondary/80 transition-colors duration-200">
              <Users className="h-3 w-3 mr-1" />
              до {listing.maxOccupants} чел.
            </Badge>
            {listing.furniture && (
              <Badge variant="secondary" className="text-xs hover:bg-secondary/80 transition-colors duration-200">
                <Sofa className="h-3 w-3 mr-1" />
                Мебель
              </Badge>
            )}
            {listing.internet && (
              <Badge variant="secondary" className="text-xs hover:bg-secondary/80 transition-colors duration-200">
                <Wifi className="h-3 w-3 mr-1" />
                Wi-Fi
              </Badge>
            )}
          </div>

          <div className="flex items-center gap-2 text-xs text-muted-foreground group-hover:text-foreground/70 transition-colors duration-300">
            <Calendar className="h-3 w-3" />
            <span>Доступно с {listing.availableFrom}</span>
          </div>

          <div className="flex gap-2 pt-2">
            <Button
              size="sm"
              className="flex-1 hover:scale-105 transition-all duration-200 active:scale-95"
              onClick={() => handleContact("phone")}
              disabled={isLoading}
            >
              <Phone className="h-4 w-4 mr-1" />
              {isLoading ? "..." : "Позвонить"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="flex-1 bg-transparent hover:scale-105 transition-all duration-200 active:scale-95"
              onClick={() => handleContact("email")}
              disabled={isLoading}
            >
              <Mail className="h-4 w-4 mr-1" />
              {isLoading ? "..." : "Написать"}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleViewDetails}
              className="hover:scale-110 transition-all duration-200 active:scale-95"
            >
              <Eye className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {showModal && <ListingModal listing={listing} isOpen={showModal} onClose={() => setShowModal(false)} />}
    </>
  )
}
