"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { format } from "date-fns"
import {
  Plane,
  Hotel,
  Map,
  Car,
  CalendarIcon,
  Users,
  MapPin,
  ArrowRightLeft,
  Check,
  Loader2,
} from "lucide-react"

type BookingType = "flights" | "hotels" | "tours" | "cars"

interface BookingFormProps {
  initialType?: BookingType
}

// Mock pricing data
const mockPricing = {
  flights: { base: 350, perPerson: 350 },
  hotels: { base: 120, perNight: 120 },
  tours: { base: 250, perPerson: 250 },
  cars: { base: 45, perDay: 45 },
}

export function BookingForm({ initialType = "flights" }: BookingFormProps) {
  const [bookingType, setBookingType] = useState<BookingType>(initialType)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  
  // Form states
  const [departure, setDeparture] = useState("")
  const [destination, setDestination] = useState("")
  const [departureDate, setDepartureDate] = useState<Date>()
  const [returnDate, setReturnDate] = useState<Date>()
  const [passengers, setPassengers] = useState("1")
  const [tripType, setTripType] = useState("roundtrip")
  const [flightClass, setFlightClass] = useState("economy")
  
  // Hotel states
  const [hotelLocation, setHotelLocation] = useState("")
  const [checkIn, setCheckIn] = useState<Date>()
  const [checkOut, setCheckOut] = useState<Date>()
  const [rooms, setRooms] = useState("1")
  const [guests, setGuests] = useState("2")
  
  // Tour states
  const [tourType, setTourType] = useState("")
  const [tourDate, setTourDate] = useState<Date>()
  const [tourParticipants, setTourParticipants] = useState("2")
  
  // Car states
  const [pickupLocation, setPickupLocation] = useState("")
  const [dropoffLocation, setDropoffLocation] = useState("")
  const [pickupDate, setPickupDate] = useState<Date>()
  const [dropoffDate, setDropoffDate] = useState<Date>()
  const [carType, setCarType] = useState("sedan")
  const [withDriver, setWithDriver] = useState(false)
  
  // Package add-ons
  const [includeVisa, setIncludeVisa] = useState(false)
  const [includeInsurance, setIncludeInsurance] = useState(false)

  const calculatePrice = () => {
    let total = 0
    const numPassengers = Number.parseInt(passengers) || 1
    const numGuests = Number.parseInt(guests) || 2
    const numRooms = Number.parseInt(rooms) || 1
    const numParticipants = Number.parseInt(tourParticipants) || 2

    switch (bookingType) {
      case "flights":
        total = mockPricing.flights.perPerson * numPassengers
        if (tripType === "roundtrip") total *= 1.8
        if (flightClass === "business") total *= 2.5
        if (flightClass === "first") total *= 4
        break
      case "hotels":
        if (checkIn && checkOut) {
          const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24))
          total = mockPricing.hotels.perNight * numRooms * Math.max(nights, 1)
        }
        break
      case "tours":
        total = mockPricing.tours.perPerson * numParticipants
        break
      case "cars":
        if (pickupDate && dropoffDate) {
          const days = Math.ceil((dropoffDate.getTime() - pickupDate.getTime()) / (1000 * 60 * 60 * 24))
          total = mockPricing.cars.perDay * Math.max(days, 1)
          if (carType === "suv") total *= 1.5
          if (carType === "luxury") total *= 2.5
          if (withDriver) total += 30 * Math.max(days, 1)
        }
        break
    }

    if (includeVisa) total += 100
    if (includeInsurance) total += 50

    return total
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    setIsSuccess(true)
  }

  if (isSuccess) {
    return (
      <Card className="border-primary/30 bg-card">
        <CardContent className="flex flex-col items-center justify-center py-16 text-center">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <Check className="h-8 w-8 text-primary" />
          </div>
          <h3 className="font-serif text-2xl font-bold text-card-foreground">
            Booking Request Submitted!
          </h3>
          <p className="mt-2 max-w-md text-muted-foreground">
            Thank you for your booking request. Our team will review your details and 
            contact you within 24 hours to confirm your reservation.
          </p>
          <div className="mt-6 rounded-lg bg-secondary p-4">
            <p className="text-sm text-muted-foreground">Estimated Total</p>
            <p className="text-3xl font-bold text-primary">${calculatePrice().toFixed(2)}</p>
          </div>
          <Button
            className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={() => setIsSuccess(false)}
          >
            Make Another Booking
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle className="font-serif text-2xl text-card-foreground">Book Your Trip</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs value={bookingType} onValueChange={(v) => setBookingType(v as BookingType)}>
          <TabsList className="mb-6 grid w-full grid-cols-4 bg-secondary">
            <TabsTrigger value="flights" className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Plane className="h-4 w-4" />
              <span className="hidden sm:inline">Flights</span>
            </TabsTrigger>
            <TabsTrigger value="hotels" className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Hotel className="h-4 w-4" />
              <span className="hidden sm:inline">Hotels</span>
            </TabsTrigger>
            <TabsTrigger value="tours" className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Map className="h-4 w-4" />
              <span className="hidden sm:inline">Tours</span>
            </TabsTrigger>
            <TabsTrigger value="cars" className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Car className="h-4 w-4" />
              <span className="hidden sm:inline">Cars</span>
            </TabsTrigger>
          </TabsList>

          <form onSubmit={handleSubmit}>
            {/* Flights Tab */}
            <TabsContent value="flights" className="space-y-6">
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    id="roundtrip"
                    name="tripType"
                    value="roundtrip"
                    checked={tripType === "roundtrip"}
                    onChange={(e) => setTripType(e.target.value)}
                    className="h-4 w-4 accent-primary"
                  />
                  <Label htmlFor="roundtrip" className="cursor-pointer">Round Trip</Label>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    id="oneway"
                    name="tripType"
                    value="oneway"
                    checked={tripType === "oneway"}
                    onChange={(e) => setTripType(e.target.value)}
                    className="h-4 w-4 accent-primary"
                  />
                  <Label htmlFor="oneway" className="cursor-pointer">One Way</Label>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="departure">From</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="departure"
                      placeholder="Departure city"
                      value={departure}
                      onChange={(e) => setDeparture(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="destination">To</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="destination"
                      placeholder="Destination city"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div className="space-y-2">
                  <Label>Departure Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !departureDate && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {departureDate ? format(departureDate, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={departureDate}
                        onSelect={setDepartureDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                {tripType === "roundtrip" && (
                  <div className="space-y-2">
                    <Label>Return Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !returnDate && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {returnDate ? format(returnDate, "PPP") : "Pick a date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={returnDate}
                          onSelect={setReturnDate}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                )}
                <div className="space-y-2">
                  <Label htmlFor="passengers">Passengers</Label>
                  <Select value={passengers} onValueChange={setPassengers}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                        <SelectItem key={num} value={num.toString()}>
                          {num} {num === 1 ? "Passenger" : "Passengers"}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="class">Class</Label>
                  <Select value={flightClass} onValueChange={setFlightClass}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="economy">Economy</SelectItem>
                      <SelectItem value="business">Business</SelectItem>
                      <SelectItem value="first">First Class</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </TabsContent>

            {/* Hotels Tab */}
            <TabsContent value="hotels" className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="hotelLocation">Destination</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="hotelLocation"
                      placeholder="City or hotel name"
                      value={hotelLocation}
                      onChange={(e) => setHotelLocation(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div className="space-y-2">
                  <Label>Check-in</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !checkIn && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {checkIn ? format(checkIn, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={checkIn}
                        onSelect={setCheckIn}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="space-y-2">
                  <Label>Check-out</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !checkOut && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {checkOut ? format(checkOut, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={checkOut}
                        onSelect={setCheckOut}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="rooms">Rooms</Label>
                  <Select value={rooms} onValueChange={setRooms}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5].map((num) => (
                        <SelectItem key={num} value={num.toString()}>
                          {num} {num === 1 ? "Room" : "Rooms"}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="guests">Guests</Label>
                  <Select value={guests} onValueChange={setGuests}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                        <SelectItem key={num} value={num.toString()}>
                          {num} {num === 1 ? "Guest" : "Guests"}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </TabsContent>

            {/* Tours Tab */}
            <TabsContent value="tours" className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="tourType">Tour Package</Label>
                  <Select value={tourType} onValueChange={setTourType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a tour package" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="historic">Historic Route (Lalibela, Gondar, Axum)</SelectItem>
                      <SelectItem value="omo">Omo Valley Cultural Tour</SelectItem>
                      <SelectItem value="danakil">Danakil Depression Expedition</SelectItem>
                      <SelectItem value="simien">Simien Mountains Trekking</SelectItem>
                      <SelectItem value="safari">African Safari Adventure</SelectItem>
                      <SelectItem value="custom">Custom Tour (Contact Us)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Start Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !tourDate && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {tourDate ? format(tourDate, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={tourDate}
                        onSelect={setTourDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tourParticipants">Participants</Label>
                  <Select value={tourParticipants} onValueChange={setTourParticipants}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                        <SelectItem key={num} value={num.toString()}>
                          {num} {num === 1 ? "Person" : "People"}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </TabsContent>

            {/* Cars Tab */}
            <TabsContent value="cars" className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="pickupLocation">Pickup Location</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="pickupLocation"
                      placeholder="Airport, city, or address"
                      value={pickupLocation}
                      onChange={(e) => setPickupLocation(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dropoffLocation">Drop-off Location</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="dropoffLocation"
                      placeholder="Same as pickup or different"
                      value={dropoffLocation}
                      onChange={(e) => setDropoffLocation(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div className="space-y-2">
                  <Label>Pickup Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !pickupDate && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {pickupDate ? format(pickupDate, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={pickupDate}
                        onSelect={setPickupDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="space-y-2">
                  <Label>Drop-off Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !dropoffDate && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {dropoffDate ? format(dropoffDate, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={dropoffDate}
                        onSelect={setDropoffDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="carType">Car Type</Label>
                  <Select value={carType} onValueChange={setCarType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sedan">Sedan</SelectItem>
                      <SelectItem value="suv">SUV</SelectItem>
                      <SelectItem value="luxury">Luxury</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-end space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="withDriver"
                      checked={withDriver}
                      onCheckedChange={(checked) => setWithDriver(checked as boolean)}
                    />
                    <Label htmlFor="withDriver" className="cursor-pointer">
                      Include driver (+$30/day)
                    </Label>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Add-ons */}
            <div className="mt-8 border-t border-border pt-6">
              <h4 className="mb-4 font-semibold text-card-foreground">Optional Add-ons</h4>
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="includeVisa"
                    checked={includeVisa}
                    onCheckedChange={(checked) => setIncludeVisa(checked as boolean)}
                  />
                  <Label htmlFor="includeVisa" className="cursor-pointer">
                    Visa Assistance (+$100)
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="includeInsurance"
                    checked={includeInsurance}
                    onCheckedChange={(checked) => setIncludeInsurance(checked as boolean)}
                  />
                  <Label htmlFor="includeInsurance" className="cursor-pointer">
                    Travel Insurance (+$50)
                  </Label>
                </div>
              </div>
            </div>

            {/* Price & Submit */}
            <div className="mt-8 flex flex-col items-end justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm text-muted-foreground">Estimated Total</p>
                <p className="text-3xl font-bold text-primary">
                  ${calculatePrice().toFixed(2)}
                </p>
                <p className="text-xs text-muted-foreground">
                  * Final price may vary based on availability
                </p>
              </div>
              <Button
                type="submit"
                size="lg"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 sm:w-auto"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  "Submit Booking Request"
                )}
              </Button>
            </div>
          </form>
        </Tabs>
      </CardContent>
    </Card>
  )
}
