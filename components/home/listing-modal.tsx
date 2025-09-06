"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  MapPin,
  Bed,
  Wifi,
  Sofa,
  Star,
  Heart,
  Phone,
  Mail,
  Calendar,
  Users,
  Car,
  PenIcon as PetIcon,
  Cigarette,
  Zap,
  Shield,
  Train,
  GraduationCap,
  X,
} from "lucide-react"
import { useState, useEffect } from "react"
import { ReviewsSection } from "./reviews-section"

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

interface ListingModalProps {
  listing: Listing
  isOpen: boolean
  onClose: () => void
}

export function ListingModal({ listing, isOpen, onClose }: ListingModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isFavorite, setIsFavorite] = useState(false)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }

    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener("keydown", handleEscape)
    }

    return () => {
      document.removeEventListener("keydown", handleEscape)
    }
  }, [isOpen, onClose])

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev === listing.images.length - 1 ? 0 : prev + 1))
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? listing.images.length - 1 : prev - 1))
  }

  const handleContact = (type: "phone" | "email") => {
    if (type === "phone") {
      window.open(`tel:${listing.landlord.phone}`)
    } else {
      window.open(`mailto:${listing.landlord.email}?subject=Интерес к объявлению: ${listing.title}`)
    }
  }

  if (!isOpen) return null

  return (
    <div className="modal-overlay animate-in fade-in-0 duration-300" onClick={onClose}>
      <div
        className="modal-content animate-in zoom-in-95 slide-in-from-bottom-4 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-card/95 backdrop-blur-sm border-b p-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold pr-8 animate-in slide-in-from-top-2 duration-300">{listing.title}</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="hover:scale-110 transition-transform duration-200"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Image Gallery */}
            <div className="space-y-4 animate-in slide-in-from-left-4 duration-500">
              <div className="relative h-64 lg:h-80 overflow-hidden rounded-lg group">
                <img
                  src={listing.images[currentImageIndex] || "/placeholder.svg"}
                  alt={listing.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                {listing.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-black/70 transition-all duration-200 hover:scale-110 opacity-0 group-hover:opacity-100"
                    >
                      ←
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-black/70 transition-all duration-200 hover:scale-110 opacity-0 group-hover:opacity-100"
                    >
                      →
                    </button>
                  </>
                )}

                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className="absolute top-3 right-3 bg-white/90 rounded-full p-2 hover:bg-white transition-all duration-200 hover:scale-110 active:scale-95"
                >
                  <Heart
                    className={`h-5 w-5 transition-all duration-300 ${isFavorite ? "fill-red-500 text-red-500 scale-110" : "text-gray-600"}`}
                  />
                </button>
              </div>

              {/* Image Thumbnails */}
              {listing.images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto animate-in slide-in-from-bottom-2 duration-500 delay-100">
                  {listing.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`flex-shrink-0 w-16 h-16 rounded-md overflow-hidden border-2 transition-all duration-200 hover:scale-105 ${
                        index === currentImageIndex
                          ? "border-primary shadow-lg"
                          : "border-transparent hover:border-primary/50"
                      }`}
                    >
                      <img
                        src={image || "/placeholder.svg"}
                        alt={`${listing.title} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Listing Details */}
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
              {/* Price and Rating */}
              <div className="flex items-center justify-between animate-in fade-in duration-500 delay-200">
                <div>
                  <div className="text-3xl font-bold text-primary">${listing.price}/мес</div>
                  <div className="text-sm text-muted-foreground">+ залог ${listing.deposit}</div>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{listing.rating}</span>
                  <span className="text-muted-foreground">({listing.reviews} отзывов)</span>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-2 animate-in slide-in-from-right-2 duration-500 delay-300">
                <MapPin className="h-5 w-5 text-muted-foreground" />
                <span className="font-medium">{listing.location}</span>
              </div>

              {/* Basic Info */}
              <div className="grid grid-cols-2 gap-4 animate-in slide-in-from-right-2 duration-500 delay-400">
                <div className="flex items-center gap-2 hover:bg-muted/50 p-2 rounded-md transition-colors duration-200">
                  <Bed className="h-4 w-4 text-muted-foreground" />
                  <span>{listing.rooms} комнат</span>
                </div>
                <div className="flex items-center gap-2 hover:bg-muted/50 p-2 rounded-md transition-colors duration-200">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <span>До {listing.maxOccupants} человек</span>
                </div>
                <div className="flex items-center gap-2 hover:bg-muted/50 p-2 rounded-md transition-colors duration-200">
                  <span className="text-muted-foreground">Площадь:</span>
                  <span>{listing.area} м²</span>
                </div>
                <div className="flex items-center gap-2 hover:bg-muted/50 p-2 rounded-md transition-colors duration-200">
                  <span className="text-muted-foreground">Этаж:</span>
                  <span>
                    {listing.floor} из {listing.totalFloors}
                  </span>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-3 animate-in slide-in-from-right-2 duration-500 delay-500">
                <h4 className="font-semibold">Удобства</h4>
                <div className="grid grid-cols-2 gap-2">
                  <div className="flex items-center gap-2 hover:bg-muted/50 p-2 rounded-md transition-all duration-200 hover:scale-105">
                    <Wifi className={`h-4 w-4 ${listing.internet ? "text-green-600" : "text-gray-400"}`} />
                    <span className={listing.internet ? "" : "text-muted-foreground line-through"}>Интернет</span>
                  </div>
                  <div className="flex items-center gap-2 hover:bg-muted/50 p-2 rounded-md transition-all duration-200 hover:scale-105">
                    <Sofa className={`h-4 w-4 ${listing.furniture ? "text-green-600" : "text-gray-400"}`} />
                    <span className={listing.furniture ? "" : "text-muted-foreground line-through"}>Мебель</span>
                  </div>
                  <div className="flex items-center gap-2 hover:bg-muted/50 p-2 rounded-md transition-all duration-200 hover:scale-105">
                    <Zap className={`h-4 w-4 ${listing.utilities ? "text-green-600" : "text-gray-400"}`} />
                    <span className={listing.utilities ? "" : "text-muted-foreground line-through"}>
                      Коммунальные услуги
                    </span>
                  </div>
                  <div className="flex items-center gap-2 hover:bg-muted/50 p-2 rounded-md transition-all duration-200 hover:scale-105">
                    <Car className={`h-4 w-4 ${listing.parking ? "text-green-600" : "text-gray-400"}`} />
                    <span className={listing.parking ? "" : "text-muted-foreground line-through"}>Парковка</span>
                  </div>
                  <div className="flex items-center gap-2 hover:bg-muted/50 p-2 rounded-md transition-all duration-200 hover:scale-105">
                    <PetIcon className={`h-4 w-4 ${listing.pets ? "text-green-600" : "text-red-600"}`} />
                    <span className={listing.pets ? "text-green-600" : "text-red-600"}>
                      {listing.pets ? "Можно с питомцами" : "Нельзя с питомцами"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 hover:bg-muted/50 p-2 rounded-md transition-all duration-200 hover:scale-105">
                    <Cigarette className={`h-4 w-4 ${listing.smoking ? "text-green-600" : "text-red-600"}`} />
                    <span className={listing.smoking ? "text-green-600" : "text-red-600"}>
                      {listing.smoking ? "Можно курить" : "Курение запрещено"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Nearby Universities */}
              {listing.nearbyUniversities.length > 0 && (
                <div className="space-y-2 animate-in slide-in-from-right-2 duration-500 delay-600">
                  <h4 className="font-semibold flex items-center gap-2">
                    <GraduationCap className="h-4 w-4" />
                    Ближайшие университеты
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {listing.nearbyUniversities.map((uni, index) => (
                      <Badge
                        key={index}
                        variant="outline"
                        className="hover:bg-primary hover:text-primary-foreground transition-colors duration-200"
                      >
                        {uni}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Transportation */}
              {listing.transportation.length > 0 && (
                <div className="space-y-2 animate-in slide-in-from-right-2 duration-500 delay-700">
                  <h4 className="font-semibold flex items-center gap-2">
                    <Train className="h-4 w-4" />
                    Транспорт
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {listing.transportation.map((transport, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="hover:bg-secondary/80 transition-colors duration-200"
                      >
                        {transport}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Availability */}
              <div className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg animate-in slide-in-from-right-2 duration-500 delay-800 hover:bg-muted/70 transition-colors duration-200">
                <Calendar className="h-4 w-4 text-green-600" />
                <span>Доступно с {listing.availableFrom}</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2 animate-in fade-in duration-500 delay-900">
            <h4 className="font-semibold">Описание</h4>
            <p className="text-muted-foreground leading-relaxed">{listing.description}</p>
          </div>

          {/* Landlord Info */}
          <Card className="animate-in slide-in-from-bottom-4 duration-500 delay-1000 hover:shadow-lg transition-shadow duration-300">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="hover:scale-110 transition-transform duration-200">
                    <AvatarImage src={listing.landlord.avatar || "/placeholder.svg"} />
                    <AvatarFallback>{listing.landlord.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{listing.landlord.name}</span>
                      {listing.landlord.verified && (
                        <Badge variant="secondary" className="bg-green-100 text-green-800 text-xs animate-pulse">
                          <Shield className="h-3 w-3 mr-1" />
                          Проверен
                        </Badge>
                      )}
                    </div>
                    <span className="text-sm text-muted-foreground">Арендодатель</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={() => handleContact("phone")}
                    className="hover:scale-105 transition-transform duration-200"
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    Позвонить
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => handleContact("email")}
                    className="hover:scale-105 transition-transform duration-200"
                  >
                    <Mail className="h-4 w-4 mr-2" />
                    Написать
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Reviews Section */}
          <ReviewsSection listingId={listing.id} averageRating={listing.rating} totalReviews={listing.reviews} />
        </div>
      </div>
    </div>
  )
}
