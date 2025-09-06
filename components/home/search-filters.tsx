"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { X, DollarSign, Home, MapPin, Bed, Wifi, Sofa } from "lucide-react"

interface Filters {
  priceRange: string
  style: string
  location: string
  rooms: string
  furniture: boolean
  internet: boolean
}

interface SearchFiltersProps {
  filters: Filters
  setFilters: (filters: Filters) => void
  onClose: () => void
}

export function SearchFilters({ filters, setFilters, onClose }: SearchFiltersProps) {
  const priceRanges = [
    { value: "cheap", label: "Дешевые", range: "200-400$", icon: "💰" },
    { value: "medium", label: "Средний сегмент", range: "400-700$", icon: "💵" },
    { value: "expensive", label: "Дорогие", range: "700$+", icon: "💎" },
  ]

  const styles = [
    { value: "new", label: "Новые", icon: "✨" },
    { value: "modern", label: "Современные", icon: "🏢" },
    { value: "simple", label: "Простые", icon: "🏠" },
    { value: "economical", label: "Экономичные", icon: "💡" },
  ]

  const roomOptions = ["1", "2", "3", "4", "5+"]

  const updateFilter = (key: keyof Filters, value: any) => {
    setFilters({ ...filters, [key]: value })
  }

  const clearFilters = () => {
    setFilters({
      priceRange: "",
      style: "",
      location: "",
      rooms: "",
      furniture: false,
      internet: false,
    })
  }

  const activeFiltersCount = Object.values(filters).filter((v) => v !== "" && v !== false).length

  return (
    <div className="border-b bg-muted/30">
      <div className="container mx-auto px-4 py-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Фильтры поиска
              {activeFiltersCount > 0 && <Badge variant="secondary">{activeFiltersCount}</Badge>}
            </CardTitle>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Price Range */}
            <div className="space-y-3">
              <Label className="flex items-center gap-2">
                <DollarSign className="h-4 w-4" />
                Ценовой диапазон
              </Label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {priceRanges.map((range) => (
                  <Button
                    key={range.value}
                    variant={filters.priceRange === range.value ? "default" : "outline"}
                    onClick={() => updateFilter("priceRange", filters.priceRange === range.value ? "" : range.value)}
                    className="justify-start h-auto p-3"
                  >
                    <div className="text-left">
                      <div className="flex items-center gap-2">
                        <span>{range.icon}</span>
                        <span className="font-medium">{range.label}</span>
                      </div>
                      <div className="text-xs text-muted-foreground">{range.range}</div>
                    </div>
                  </Button>
                ))}
              </div>
            </div>

            {/* Style */}
            <div className="space-y-3">
              <Label className="flex items-center gap-2">
                <Home className="h-4 w-4" />
                Стиль жилья
              </Label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {styles.map((style) => (
                  <Button
                    key={style.value}
                    variant={filters.style === style.value ? "default" : "outline"}
                    onClick={() => updateFilter("style", filters.style === style.value ? "" : style.value)}
                    className="justify-start"
                  >
                    <span className="mr-2">{style.icon}</span>
                    {style.label}
                  </Button>
                ))}
              </div>
            </div>

            {/* Location */}
            <div className="space-y-3">
              <Label htmlFor="location" className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Район или город
              </Label>
              <Input
                id="location"
                placeholder="Например: центр, Киевский район..."
                value={filters.location}
                onChange={(e) => updateFilter("location", e.target.value)}
              />
            </div>

            {/* Rooms */}
            <div className="space-y-3">
              <Label className="flex items-center gap-2">
                <Bed className="h-4 w-4" />
                Количество комнат
              </Label>
              <div className="flex gap-2">
                {roomOptions.map((room) => (
                  <Button
                    key={room}
                    variant={filters.rooms === room ? "default" : "outline"}
                    size="sm"
                    onClick={() => updateFilter("rooms", filters.rooms === room ? "" : room)}
                  >
                    {room}
                  </Button>
                ))}
              </div>
            </div>

            {/* Additional Features */}
            <div className="space-y-4">
              <Label>Дополнительные удобства</Label>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sofa className="h-4 w-4" />
                    <span>Мебель включена</span>
                  </div>
                  <Switch
                    checked={filters.furniture}
                    onCheckedChange={(checked) => updateFilter("furniture", checked)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Wifi className="h-4 w-4" />
                    <span>Интернет включен</span>
                  </div>
                  <Switch checked={filters.internet} onCheckedChange={(checked) => updateFilter("internet", checked)} />
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4 border-t">
              <Button variant="outline" onClick={clearFilters} className="flex-1 bg-transparent">
                Сбросить все
              </Button>
              <Button onClick={onClose} className="flex-1">
                Применить фильтры
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
