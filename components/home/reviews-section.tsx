"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Star, ThumbsUp, Shield, Plus, Minus } from "lucide-react"
import { mockReviews } from "@/lib/mock-data"

interface ReviewsSectionProps {
  listingId: string
  averageRating: number
  totalReviews: number
}

export function ReviewsSection({ listingId, averageRating, totalReviews }: ReviewsSectionProps) {
  const [showWriteReview, setShowWriteReview] = useState(false)
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "highest" | "lowest">("newest")
  const [newReview, setNewReview] = useState({
    rating: 5,
    title: "",
    comment: "",
    pros: [""],
    cons: [""],
  })

  const listingReviews = mockReviews.filter((review) => review.listingId === listingId)

  const sortedReviews = [...listingReviews].sort((a, b) => {
    switch (sortBy) {
      case "newest":
        return new Date(b.date).getTime() - new Date(a.date).getTime()
      case "oldest":
        return new Date(a.date).getTime() - new Date(b.date).getTime()
      case "highest":
        return b.rating - a.rating
      case "lowest":
        return a.rating - b.rating
      default:
        return 0
    }
  })

  const ratingDistribution = [5, 4, 3, 2, 1].map((rating) => ({
    rating,
    count: listingReviews.filter((review) => review.rating === rating).length,
    percentage: (listingReviews.filter((review) => review.rating === rating).length / listingReviews.length) * 100,
  }))

  const addPro = () => {
    setNewReview((prev) => ({ ...prev, pros: [...prev.pros, ""] }))
  }

  const addCon = () => {
    setNewReview((prev) => ({ ...prev, cons: [...prev.cons, ""] }))
  }

  const removePro = (index: number) => {
    setNewReview((prev) => ({ ...prev, pros: prev.pros.filter((_, i) => i !== index) }))
  }

  const removeCon = (index: number) => {
    setNewReview((prev) => ({ ...prev, cons: prev.cons.filter((_, i) => i !== index) }))
  }

  const updatePro = (index: number, value: string) => {
    setNewReview((prev) => ({
      ...prev,
      pros: prev.pros.map((pro, i) => (i === index ? value : pro)),
    }))
  }

  const updateCon = (index: number, value: string) => {
    setNewReview((prev) => ({
      ...prev,
      cons: prev.cons.map((con, i) => (i === index ? value : con)),
    }))
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("ru-RU", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <div className="space-y-6">
      {/* Rating Overview */}
      <Card className="animate-in slide-in-from-bottom duration-500">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
            Отзывы и рейтинги
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Average Rating */}
            <div className="text-center space-y-2">
              <div className="text-4xl font-bold">{averageRating}</div>
              <div className="flex justify-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-5 w-5 ${star <= averageRating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                  />
                ))}
              </div>
              <div className="text-sm text-muted-foreground">{totalReviews} отзывов</div>
            </div>

            {/* Rating Distribution */}
            <div className="space-y-2">
              {ratingDistribution.map(({ rating, count, percentage }) => (
                <div key={rating} className="flex items-center gap-2 text-sm">
                  <span className="w-8">{rating}</span>
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <div className="flex-1 bg-muted rounded-full h-2">
                    <div
                      className="bg-yellow-400 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="w-8 text-muted-foreground">{count}</span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 animate-in slide-in-from-left duration-500 delay-100">
        <div className="flex items-center gap-2">
          <Label htmlFor="sort">Сортировать:</Label>
          <select
            id="sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-3 py-1 border rounded-md bg-background"
          >
            <option value="newest">Сначала новые</option>
            <option value="oldest">Сначала старые</option>
            <option value="highest">Высокий рейтинг</option>
            <option value="lowest">Низкий рейтинг</option>
          </select>
        </div>

        <Button
          onClick={() => setShowWriteReview(!showWriteReview)}
          className="hover:scale-105 transition-transform duration-200"
        >
          {showWriteReview ? "Отменить" : "Написать отзыв"}
        </Button>
      </div>

      {/* Write Review Form */}
      {showWriteReview && (
        <Card className="animate-in slide-in-from-top duration-300">
          <CardHeader>
            <CardTitle>Написать отзыв</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Рейтинг</Label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setNewReview((prev) => ({ ...prev, rating: star }))}
                      className="hover:scale-110 transition-transform duration-200"
                    >
                      <Star
                        className={`h-6 w-6 ${
                          star <= newReview.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="title">Заголовок отзыва</Label>
                <Input
                  id="title"
                  value={newReview.title}
                  onChange={(e) => setNewReview((prev) => ({ ...prev, title: e.target.value }))}
                  placeholder="Краткое описание вашего опыта"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="comment">Подробный отзыв</Label>
              <Textarea
                id="comment"
                value={newReview.comment}
                onChange={(e) => setNewReview((prev) => ({ ...prev, comment: e.target.value }))}
                placeholder="Расскажите о своем опыте проживания..."
                rows={4}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Pros */}
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Plus className="h-4 w-4 text-green-600" />
                  Плюсы
                </Label>
                {newReview.pros.map((pro, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      value={pro}
                      onChange={(e) => updatePro(index, e.target.value)}
                      placeholder="Что понравилось?"
                    />
                    {newReview.pros.length > 1 && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => removePro(index)}
                        className="hover:scale-105 transition-transform duration-200"
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={addPro}
                  className="hover:scale-105 transition-transform duration-200 bg-transparent"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Добавить плюс
                </Button>
              </div>

              {/* Cons */}
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Minus className="h-4 w-4 text-red-600" />
                  Минусы
                </Label>
                {newReview.cons.map((con, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      value={con}
                      onChange={(e) => updateCon(index, e.target.value)}
                      placeholder="Что не понравилось?"
                    />
                    {newReview.cons.length > 1 && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => removeCon(index)}
                        className="hover:scale-105 transition-transform duration-200"
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={addCon}
                  className="hover:scale-105 transition-transform duration-200 bg-transparent"
                >
                  <Minus className="h-4 w-4 mr-2" />
                  Добавить минус
                </Button>
              </div>
            </div>

            <div className="flex gap-2">
              <Button className="hover:scale-105 transition-transform duration-200">Опубликовать отзыв</Button>
              <Button
                variant="outline"
                onClick={() => setShowWriteReview(false)}
                className="hover:scale-105 transition-transform duration-200"
              >
                Отменить
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Reviews List */}
      <div className="space-y-4">
        {sortedReviews.map((review, index) => (
          <Card
            key={review.id}
            className="animate-in slide-in-from-bottom duration-500"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <CardContent className="p-6">
              <div className="space-y-4">
                {/* Review Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="hover:scale-110 transition-transform duration-200">
                      <AvatarImage src={review.userAvatar || "/placeholder.svg"} />
                      <AvatarFallback>{review.userName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{review.userName}</span>
                        {review.verified && (
                          <Badge variant="secondary" className="bg-green-100 text-green-800 text-xs">
                            <Shield className="h-3 w-3 mr-1" />
                            Проверен
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="flex">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`h-4 w-4 ${
                                star <= review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                        <span>•</span>
                        <span>{formatDate(review.date)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Review Content */}
                <div className="space-y-3">
                  <h4 className="font-semibold">{review.title}</h4>
                  <p className="text-muted-foreground leading-relaxed">{review.comment}</p>

                  {/* Pros and Cons */}
                  {(review.pros.length > 0 || review.cons.length > 0) && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                      {review.pros.length > 0 && (
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-sm font-medium text-green-700">
                            <Plus className="h-4 w-4" />
                            Плюсы
                          </div>
                          <ul className="space-y-1">
                            {review.pros.map((pro, index) => (
                              <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                                <span className="text-green-600 mt-1">•</span>
                                {pro}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {review.cons.length > 0 && (
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-sm font-medium text-red-700">
                            <Minus className="h-4 w-4" />
                            Минусы
                          </div>
                          <ul className="space-y-1">
                            {review.cons.map((con, index) => (
                              <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                                <span className="text-red-600 mt-1">•</span>
                                {con}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Review Actions */}
                <div className="flex items-center gap-4 pt-2 border-t">
                  <Button variant="ghost" size="sm" className="hover:scale-105 transition-transform duration-200">
                    <ThumbsUp className="h-4 w-4 mr-2" />
                    Полезно ({review.helpful})
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {sortedReviews.length === 0 && (
        <Card className="animate-in fade-in duration-500">
          <CardContent className="text-center py-8">
            <Star className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Пока нет отзывов</h3>
            <p className="text-muted-foreground mb-4">Будьте первым, кто оставит отзыв об этом жилье!</p>
            <Button
              onClick={() => setShowWriteReview(true)}
              className="hover:scale-105 transition-transform duration-200"
            >
              Написать первый отзыв
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
