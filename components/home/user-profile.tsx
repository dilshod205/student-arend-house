"use client"

import { useState } from "react"
import { useAuth } from "@/components/auth/auth-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SettingsModal } from "./settings-modal"
import { User, Settings, Heart, Eye, Edit, Save, GraduationCap, Phone, Mail } from "lucide-react"
import { ListingCard } from "./listing-card"
import { mockListings } from "@/lib/mock-data"

export function UserProfile() {
  const { user, updateProfile } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [profileData, setProfileData] = useState(user?.profile || {})
  const [showSettings, setShowSettings] = useState(false)

  if (!user) return null

  const favoriteListings = mockListings.filter((listing) => user.favorites.includes(listing.id))
  const viewedListings = mockListings.filter((listing) => user.viewedListings.includes(listing.id))

  const handleSaveProfile = () => {
    updateProfile(profileData)
    setIsEditing(false)
  }

  const handleBudgetChange = (values: number[]) => {
    setProfileData({
      ...profileData,
      budget: { min: values[0], max: values[1] },
    })
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Profile Header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <Avatar className="w-20 h-20">
              <AvatarImage src={user.profile.avatar || "/placeholder.svg"} />
              <AvatarFallback className="text-2xl">
                {user.profile.firstName?.charAt(0) || user.email.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-bold">
                  {user.profile.firstName && user.profile.lastName
                    ? `${user.profile.firstName} ${user.profile.lastName}`
                    : user.email}
                </h1>
                <Badge variant="secondary">{user.country}</Badge>
              </div>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                {user.profile.university && (
                  <div className="flex items-center gap-1">
                    <GraduationCap className="h-4 w-4" />
                    <span>{user.profile.university}</span>
                  </div>
                )}
                {user.profile.phone && (
                  <div className="flex items-center gap-1">
                    <Phone className="h-4 w-4" />
                    <span>{user.profile.phone}</span>
                  </div>
                )}
                <div className="flex items-center gap-1">
                  <Mail className="h-4 w-4" />
                  <span>{user.email}</span>
                </div>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Heart className="h-4 w-4 text-red-500" />
                  <span>{user.favorites.length} избранных</span>
                </div>
                <div className="flex items-center gap-1">
                  <Eye className="h-4 w-4 text-blue-500" />
                  <span>{user.viewedListings.length} просмотрено</span>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <Button onClick={() => setIsEditing(!isEditing)} variant={isEditing ? "default" : "outline"}>
                {isEditing ? <Save className="h-4 w-4 mr-2" /> : <Edit className="h-4 w-4 mr-2" />}
                {isEditing ? "Сохранить" : "Редактировать"}
              </Button>
              <Button onClick={() => setShowSettings(true)} variant="outline">
                <Settings className="h-4 w-4 mr-2" />
                Настройки
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Profile Tabs */}
      <Tabs defaultValue="favorites" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="favorites" className="flex items-center gap-2">
            <Heart className="h-4 w-4" />
            Избранное
          </TabsTrigger>
          <TabsTrigger value="viewed" className="flex items-center gap-2">
            <Eye className="h-4 w-4" />
            Просмотренное
          </TabsTrigger>
          <TabsTrigger value="profile" className="flex items-center gap-2">
            <User className="h-4 w-4" />
            Профиль
          </TabsTrigger>
        </TabsList>

        {/* Favorites Tab */}
        <TabsContent value="favorites" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Избранные объявления ({favoriteListings.length})</h2>
          </div>

          {favoriteListings.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {favoriteListings.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Нет избранных объявлений</h3>
                <p className="text-muted-foreground mb-4">
                  Добавляйте понравившиеся объявления в избранное, нажимая на сердечко
                </p>
                <Button variant="outline">Найти жилье</Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Viewed Tab */}
        <TabsContent value="viewed" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Просмотренные объявления ({viewedListings.length})</h2>
          </div>

          {viewedListings.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {viewedListings.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <Eye className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Нет просмотренных объявлений</h3>
                <p className="text-muted-foreground">Здесь будут отображаться объявления, которые вы просматривали</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Profile Tab */}
        <TabsContent value="profile" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Личная информация</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">Имя</Label>
                  <Input
                    id="firstName"
                    value={profileData.firstName || ""}
                    onChange={(e) => setProfileData({ ...profileData, firstName: e.target.value })}
                    disabled={!isEditing}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Фамилия</Label>
                  <Input
                    id="lastName"
                    value={profileData.lastName || ""}
                    onChange={(e) => setProfileData({ ...profileData, lastName: e.target.value })}
                    disabled={!isEditing}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Телефон</Label>
                  <Input
                    id="phone"
                    value={profileData.phone || ""}
                    onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                    disabled={!isEditing}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="university">Университет</Label>
                  <Input
                    id="university"
                    value={profileData.university || ""}
                    onChange={(e) => setProfileData({ ...profileData, university: e.target.value })}
                    disabled={!isEditing}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="studyYear">Курс обучения</Label>
                  <Select
                    value={profileData.studyYear || ""}
                    onValueChange={(value) => setProfileData({ ...profileData, studyYear: value })}
                    disabled={!isEditing}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Выберите курс" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 курс</SelectItem>
                      <SelectItem value="2">2 курс</SelectItem>
                      <SelectItem value="3">3 курс</SelectItem>
                      <SelectItem value="4">4 курс</SelectItem>
                      <SelectItem value="5">5 курс</SelectItem>
                      <SelectItem value="graduate">Аспирантура</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {isEditing && (
                <div className="flex gap-2 pt-4">
                  <Button onClick={handleSaveProfile}>Сохранить изменения</Button>
                  <Button variant="outline" onClick={() => setIsEditing(false)}>
                    Отмена
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Settings Modal */}
      <SettingsModal isOpen={showSettings} onClose={() => setShowSettings(false)} />
    </div>
  )
}
