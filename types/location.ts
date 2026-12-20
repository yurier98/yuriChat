export interface LocationResponse {
  name: string
  coordinates: {
    latitude: number
    longitude: number
  }
  city: string
  countryCode: string
  flag: string
}
