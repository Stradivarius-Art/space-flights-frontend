export interface RegisterForm {
  first_name: string
  last_name: string
  patronymic: string
  email: string
  password: string
  birth_date: string
}

export interface LoginForm {
  email: string
  password: string
}

export interface User {
  id: number
  name: string
  birth_date: string
  email: string
}

export interface RegisterResponse {
  data: {
    user: {
      name: string
      email: string
    }
    code: number
    message: string
  }
}

export interface LoginResponse {
  data: {
    user: User
    token: string
  }
}

export interface Mission {
  id: number
  name: string
  launch_date: string
  landing_date: string
  launch_site_name: string
  launch_site_latitude: number
  launch_site_longitude: number
  landing_site_name: string
  landing_site_latitude: number
  landing_site_longitude: number
  spaceship?: Spaceship
  participants?: Participant[]
}

export interface Spaceship {
  id: number
  name: string
  command_module: string
  martian_module: string
}

export interface Participant {
  id: number
  name: string
  role: string
}

export interface Flight {
  id: number
  flight_number: string
  destination: string
  launch_date: string
  seats_available: number
}

export interface CreateFlightForm {
  flight_number: string
  destination: string
  launch_date: string
  seats_available: number
}

export interface WatermarkData {
  fileimage: File | null
  message: string
}
