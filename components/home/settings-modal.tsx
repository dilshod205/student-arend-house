"use client"

import { useState } from "react"
import { useAuth } from "@/components/auth/auth-provider"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  X,
  Settings,
  Globe,
  Info,
  Moon,
  Sun,
  Monitor,
  Users,
  Sofa,
  Wifi,
  Bell,
  Shield,
  Mail,
  MapPin,
  Heart,
  Star,
  Award,
  Calendar,
} from "lucide-react"

interface SettingsModalProps {
  isOpen: boolean
  onClose: () => void
}

export function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const { user, updateProfile, updateCountry } = useAuth()
  const { theme, setTheme } = useTheme()
  const [profileData, setProfileData] = useState(user?.profile || {})
  const [selectedLanguage, setSelectedLanguage] = useState("ru")
  const [selectedCountry, setSelectedCountry] = useState(user?.country || "")

  if (!isOpen || !user) return null

  const handleSaveSettings = () => {
    updateProfile(profileData)
    if (selectedCountry !== user.country) {
      updateCountry(selectedCountry)
    }
    onClose()
  }

  const handleBudgetChange = (values: number[]) => {
    setProfileData({
      ...profileData,
      budget: { min: values[0], max: values[1] },
    })
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-background border rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b bg-gradient-to-r from-emerald-500/10 to-teal-500/10">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-500/20 rounded-lg">
              <Settings className="h-5 w-5 text-emerald-600" />
            </div>
            <h2 className="text-xl font-semibold">Настройки</h2>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-120px)]">
          <Tabs defaultValue="general" className="p-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="general" className="flex items-center gap-2">
                <Settings className="h-4 w-4" />
                Общие
              </TabsTrigger>
              <TabsTrigger value="language" className="flex items-center gap-2">
                <Globe className="h-4 w-4" />
                Язык
              </TabsTrigger>
              <TabsTrigger value="preferences" className="flex items-center gap-2">
                <Heart className="h-4 w-4" />
                Предпочтения
              </TabsTrigger>
              <TabsTrigger value="about" className="flex items-center gap-2">
                <Info className="h-4 w-4" />О нас
              </TabsTrigger>
            </TabsList>

            {/* General Settings */}
            <TabsContent value="general" className="space-y-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Monitor className="h-5 w-5" />
                    Внешний вид
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <Label>Тема оформления</Label>
                    <div className="flex gap-2">
                      <Button
                        variant={theme === "light" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setTheme("light")}
                        className="flex items-center gap-2"
                      >
                        <Sun className="h-4 w-4" />
                        Светлая
                      </Button>
                      <Button
                        variant={theme === "dark" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setTheme("dark")}
                        className="flex items-center gap-2"
                      >
                        <Moon className="h-4 w-4" />
                        Тёмная
                      </Button>
                      <Button
                        variant={theme === "system" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setTheme("system")}
                        className="flex items-center gap-2"
                      >
                        <Monitor className="h-4 w-4" />
                        Системная
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Локация
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Страна</Label>
                    <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                      <SelectTrigger>
                        <SelectValue placeholder="Выберите страну" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Россия">🇷🇺 Россия</SelectItem>
                        <SelectItem value="Украина">🇺🇦 Украина</SelectItem>
                        <SelectItem value="Беларусь">🇧🇾 Беларусь</SelectItem>
                        <SelectItem value="Казахстан">🇰🇿 Казахстан</SelectItem>
                        <SelectItem value="Польша">🇵🇱 Польша</SelectItem>
                        <SelectItem value="Германия">🇩🇪 Германия</SelectItem>
                        <SelectItem value="США">🇺🇸 США</SelectItem>
                        <SelectItem value="Канада">🇨🇦 Канада</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bell className="h-5 w-5" />
                    Уведомления
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      <span>Email уведомления</span>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Heart className="h-4 w-4" />
                      <span>Новые объявления</span>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4" />
                      <span>Рекомендации</span>
                    </div>
                    <Switch />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Language Settings */}
            <TabsContent value="language" className="space-y-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="h-5 w-5" />
                    Язык интерфейса
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Выберите язык</Label>
                    <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ru">🇷🇺 Русский</SelectItem>
                        <SelectItem value="en">🇺🇸 English</SelectItem>
                        <SelectItem value="uk">🇺🇦 Українська</SelectItem>
                        <SelectItem value="pl">🇵🇱 Polski</SelectItem>
                        <SelectItem value="de">🇩🇪 Deutsch</SelectItem>
                        <SelectItem value="fr">🇫🇷 Français</SelectItem>
                        <SelectItem value="es">🇪🇸 Español</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      Изменение языка будет применено после перезагрузки страницы. В настоящее время поддерживается
                      полная локализация для русского и английского языков.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Preferences */}
            <TabsContent value="preferences" className="space-y-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Бюджет</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label>Диапазон цен ($/месяц)</Label>
                      <div className="text-sm text-muted-foreground">
                        ${profileData.budget?.min || 200} - ${profileData.budget?.max || 1000}
                      </div>
                    </div>
                    <Slider
                      value={[profileData.budget?.min || 200, profileData.budget?.max || 1000]}
                      onValueChange={handleBudgetChange}
                      max={2000}
                      min={100}
                      step={50}
                      className="w-full"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Предпочтения жилья</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        <span>Готов жить с соседями</span>
                      </div>
                      <Switch
                        checked={profileData.preferences?.roommates || false}
                        onCheckedChange={(checked) =>
                          setProfileData({
                            ...profileData,
                            preferences: { ...profileData.preferences, roommates: checked },
                          })
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Sofa className="h-4 w-4" />
                        <span>Нужна мебель</span>
                      </div>
                      <Switch
                        checked={profileData.preferences?.furniture || false}
                        onCheckedChange={(checked) =>
                          setProfileData({
                            ...profileData,
                            preferences: { ...profileData.preferences, furniture: checked },
                          })
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Wifi className="h-4 w-4" />
                        <span>Нужен интернет</span>
                      </div>
                      <Switch
                        checked={profileData.preferences?.internet || false}
                        onCheckedChange={(checked) =>
                          setProfileData({
                            ...profileData,
                            preferences: { ...profileData.preferences, internet: checked },
                          })
                        }
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* About Us */}
            <TabsContent value="about" className="space-y-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="h-5 w-5" />О StudentHome
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      StudentHome — это современная платформа для поиска студенческого жилья, созданная специально для
                      молодых людей, которые ищут комфортное и доступное жильё во время учёбы.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <Users className="h-5 w-5 text-emerald-600" />
                          <h4 className="font-semibold">Для студентов</h4>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Специально разработано с учётом потребностей студентов
                        </p>
                      </div>

                      <div className="p-4 bg-teal-50 dark:bg-teal-950/20 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <Shield className="h-5 w-5 text-teal-600" />
                          <h4 className="font-semibold">Безопасность</h4>
                        </div>
                        <p className="text-sm text-muted-foreground">Проверенные арендодатели и безопасные сделки</p>
                      </div>

                      <div className="p-4 bg-cyan-50 dark:bg-cyan-950/20 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <MapPin className="h-5 w-5 text-cyan-600" />
                          <h4 className="font-semibold">Удобство</h4>
                        </div>
                        <p className="text-sm text-muted-foreground">Интерактивные карты и умные фильтры поиска</p>
                      </div>

                      <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <Heart className="h-5 w-5 text-blue-600" />
                          <h4 className="font-semibold">Сообщество</h4>
                        </div>
                        <p className="text-sm text-muted-foreground">Отзывы и рейтинги от реальных студентов</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Версия и обновления
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Версия приложения</span>
                      <span className="text-sm font-mono bg-muted px-2 py-1 rounded">v2.1.0</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Последнее обновление</span>
                      <span className="text-sm text-muted-foreground">15 декабря 2024</span>
                    </div>
                    <div className="pt-2">
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        Проверить обновления
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t bg-muted/30">
          <div className="text-sm text-muted-foreground">Изменения будут сохранены автоматически</div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose}>
              Отмена
            </Button>
            <Button onClick={handleSaveSettings}>Сохранить настройки</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
