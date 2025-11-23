import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
export interface Car {
  id: string;
  name: string;
  brand: string;
  price: number;
  image: string;
  bodyType: "Sedan" | "SUV" | "Hatchback" | "Coupe" | "Convertible" | "Wagon";
  fuelType: "Petrol" | "Diesel" | "Electric" | "Hybrid";
  year: number;
  mileage: string;
  transmission: "Manual" | "Automatic";
  seating: number;
  engineCapacity: string;
  power: string;
  torque: string;
  topSpeed: string;
  acceleration: string;
  features: string[];
  colors: string[];
  description: string;
  featured?: boolean;
}

// NOTE: Image paths point to /src/assets/cars/. Ensure these 100 images exist in your project.

export const cars: Car[] = [
  // --- Original 19 Cars (Updated paths) ---
  {
    id: "1",
    name: "Tesla Model S Plaid",
    brand: "Tesla",
    price: 12999000,
    image: "/src/assets/cars/tesla-model-s.jpg",
    bodyType: "Sedan",
    fuelType: "Electric",
    year: 2024,
    mileage: "637 km",
    transmission: "Automatic",
    seating: 5,
    engineCapacity: "N/A",
    power: "1020 hp",
    torque: "1420 Nm",
    topSpeed: "322 km/h",
    acceleration: "0-100 km/h in 1.99s",
    features: ["Autopilot", "17-inch Cinematic Display", "Tri-Motor AWD", "Ludicrous Mode"],
    colors: ["Pearl White", "Solid Black", "Deep Blue Metallic", "Red Multi-Coat"],
    description: "The fastest accelerating production car in the world. With a top speed of 322 km/h and instant torque, the Model S Plaid redefines performance.",
    featured: true
  },
  {
    id: "2",
    name: "Porsche 911 Turbo S",
    brand: "Porsche",
    price: 27000000,
    image: "/src/assets/cars/porsche-911-turbo-s.jpg",
    bodyType: "Coupe",
    fuelType: "Petrol",
    year: 2024,
    mileage: "10 km/l",
    transmission: "Automatic",
    seating: 4,
    engineCapacity: "3745 cc",
    power: "640 hp",
    torque: "800 Nm",
    topSpeed: "330 km/h",
    acceleration: "0-100 km/h in 2.7s",
    features: ["Active Suspension", "Sport Chrono Package", "Ceramic Brakes", "Burmester Sound"],
    colors: ["GT Silver", "Racing Yellow", "Guards Red", "Gentian Blue"],
    description: "The ultimate sports car. Twin-turbocharged flat-six engine delivering breathtaking performance with legendary Porsche handling.",
    featured: true
  },
  {
    id: "3",
    name: "Mercedes-AMG G63",
    brand: "Mercedes-Benz",
    price: 22500000,
    image: "/src/assets/cars/mercedes-amg-g63.jpg",
    bodyType: "SUV",
    fuelType: "Petrol",
    year: 2024,
    mileage: "7 km/l",
    transmission: "Automatic",
    seating: 5,
    engineCapacity: "3982 cc",
    power: "585 hp",
    torque: "850 Nm",
    topSpeed: "240 km/h",
    acceleration: "0-100 km/h in 4.5s",
    features: ["AMG Performance 4MATIC", "Differential Locks", "Burmester 3D Sound", "Nappa Leather"],
    colors: ["Obsidian Black", "Polar White", "designo Platinum Magno", "AMG Night Black"],
    description: "Icon meets performance. The legendary G-Wagon with AMG's monstrous V8 twin-turbo engine combines luxury, capability, and pure power.",
    featured: true
  },
  {
    id: "4",
    name: "BMW M3 Competition",
    brand: "BMW",
    price: 14500000,
    image: "/src/assets/cars/bmw-m3-comp.jpg",
    bodyType: "Sedan",
    fuelType: "Petrol",
    year: 2024,
    mileage: "9 km/l",
    transmission: "Automatic",
    seating: 5,
    engineCapacity: "2993 cc",
    power: "510 hp",
    torque: "650 Nm",
    topSpeed: "290 km/h",
    acceleration: "0-100 km/h in 3.9s",
    features: ["M xDrive", "Carbon Fiber Roof", "M Sport Exhaust", "Harman Kardon Sound"],
    colors: ["Brooklyn Grey", "Isle of Man Green", "Sao Paulo Yellow", "Toronto Red"],
    description: "Pure driving machine. Twin-turbo inline-six with M Division's finest engineering delivers an unmatched driving experience.",
    featured: false
  },
  {
    id: "5",
    name: "Audi RS e-tron GT",
    brand: "Audi",
    price: 17500000,
    image: "/src/assets/cars/audi-rs-etron.jpg",
    bodyType: "Sedan",
    fuelType: "Electric",
    year: 2024,
    mileage: "472 km",
    transmission: "Automatic",
    seating: 5,
    engineCapacity: "N/A",
    power: "646 hp",
    torque: "830 Nm",
    topSpeed: "250 km/h",
    acceleration: "0-100 km/h in 3.3s",
    features: ["Quattro AWD", "Air Suspension", "Matrix LED Headlights", "Bang & Olufsen 3D Sound"],
    colors: ["Tactical Green", "Daytona Grey", "Suzuka Grey", "Kemora Grey"],
    description: "Electric performance perfected. Combining Audi's luxury craftsmanship with thrilling electric performance and stunning design.",
    featured: false
  },
  {
    id: "6",
    name: "Lamborghini Huracán EVO",
    brand: "Lamborghini",
    price: 35000000,
    image: "/src/assets/cars/lamborghini-huracan-evo.jpg",
    bodyType: "Coupe",
    fuelType: "Petrol",
    year: 2024,
    mileage: "7 km/l",
    transmission: "Automatic",
    seating: 2,
    engineCapacity: "5204 cc",
    power: "640 hp",
    torque: "600 Nm",
    topSpeed: "325 km/h",
    acceleration: "0-100 km/h in 2.9s",
    features: ["LDVI System", "Active Aerodynamics", "Carbon Ceramic Brakes", "Sensonum Sound"],
    colors: ["Arancio Borealis", "Blu Cepheus", "Verde Mantis", "Bianco Monocerus"],
    description: "Italian supercar excellence. Naturally aspirated V10 screaming to 8,500 RPM with cutting-edge aerodynamics and exotic styling.",
    featured: true
  },
  {
    id: "7",
    name: "Range Rover Autobiography",
    brand: "Land Rover",
    price: 24000000,
    image: "/src/assets/cars/range-rover-auto.jpg",
    bodyType: "SUV",
    fuelType: "Hybrid",
    year: 2024,
    mileage: "12 km/l",
    transmission: "Automatic",
    seating: 5,
    engineCapacity: "2997 cc",
    power: "400 hp",
    torque: "550 Nm",
    topSpeed: "225 km/h",
    acceleration: "0-100 km/h in 5.5s",
    features: ["Air Suspension", "Terrain Response 2", "Meridian Signature Sound", "Massage Seats"],
    colors: ["Santorini Black", "Fuji White", "Byron Blue", "Carpathian Grey"],
    description: "Ultimate luxury SUV. Combining unparalleled off-road capability with opulent interior craftsmanship and refined road manners.",
    featured: false
  },
  {
    id: "8",
    name: "Ferrari Roma",
    brand: "Ferrari",
    price: 38000000,
    image: "/src/assets/cars/ferrari-roma.jpg",
    bodyType: "Coupe",
    fuelType: "Petrol",
    year: 2024,
    mileage: "8 km/l",
    transmission: "Automatic",
    seating: 4,
    engineCapacity: "3855 cc",
    power: "620 hp",
    torque: "760 Nm",
    topSpeed: "320 km/h",
    acceleration: "0-100 km/h in 3.4s",
    features: ["8-Speed DCT", "Side Slip Control", "Manettino Drive Mode", "Carbon Fiber Racing Seats"],
    colors: ["Rosso Corsa", "Giallo Modena", "Blu Corsa", "Nero Daytona"],
    description: "La Nuova Dolce Vita. Twin-turbo V8 delivering Ferrari performance wrapped in elegant, timeless Italian grand touring design.",
    featured: false
  },
  {
    id: "9",
    name: "Aston Martin DB11",
    brand: "Aston Martin",
    price: 31000000,
    image: "/src/assets/cars/aston-martin-db11.jpg",
    bodyType: "Coupe",
    fuelType: "Petrol",
    year: 2024,
    mileage: "9 km/l",
    transmission: "Automatic",
    seating: 4,
    engineCapacity: "3982 cc",
    power: "503 hp",
    torque: "675 Nm",
    topSpeed: "301 km/h",
    acceleration: "0-100 km/h in 3.9s",
    features: ["Adaptive Damping", "Carbon Ceramic Brakes", "Bang & Olufsen BeoSonic", "Bridge of Weir Leather"],
    colors: ["Lightning Silver", "Mariana Blue", "Jet Black", "Magnetic Silver"],
    description: "British elegance meets performance. Twin-turbo V8 wrapped in handcrafted luxury and timeless Aston Martin design language.",
    featured: false
  },
  {
    id: "10",
    name: "Maserati MC20",
    brand: "Maserati",
    price: 32000000,
    image: "/src/assets/cars/maserati-mc20.jpg",
    bodyType: "Coupe",
    fuelType: "Petrol",
    year: 2024,
    mileage: "8 km/l",
    transmission: "Automatic",
    seating: 2,
    engineCapacity: "3000 cc",
    power: "630 hp",
    torque: "730 Nm",
    topSpeed: "325 km/h",
    acceleration: "0-100 km/h in 2.9s",
    features: ["Nettuno V6 Engine", "Carbon Fiber Monocoque", "Butterfly Doors", "Sonus Faber Audio"],
    colors: ["Bianco Audace", "Blu Infinito", "Giallo Genio", "Nero Essenza"],
    description: "Racing DNA for the road. Innovative Nettuno V6 with F1-derived technology in stunning Italian supercar packaging.",
    featured: false
  },
  {
    id: "11",
    name: "Bentley Continental GT",
    brand: "Bentley",
    price: 42500000,
    image: "/src/assets/cars/bentley-cont-gt.jpg",
    bodyType: "Coupe",
    fuelType: "Petrol",
    year: 2024,
    mileage: "9 km/l",
    transmission: "Automatic",
    seating: 4,
    engineCapacity: "5950 cc",
    power: "659 hp",
    torque: "900 Nm",
    topSpeed: "333 km/h",
    acceleration: "0-100 km/h in 3.6s",
    features: ["W12 Twin-Turbo Engine", "All-Wheel Drive", "Naim for Bentley Audio", "Bentley Dynamic Ride"],
    colors: ["Moonbeam Silver", "Beluga Black", "Cricket Ball Red", "Glacier White"],
    description: "Ultimate grand touring luxury. Handcrafted British excellence with a mighty W12 engine delivering effortless performance and unmatched refinement.",
    featured: true
  },
  {
    id: "12",
    name: "Rolls-Royce Ghost",
    brand: "Rolls-Royce",
    price: 54000000,
    image: "/src/assets/cars/rolls-royce-ghost.jpg",
    bodyType: "Sedan",
    fuelType: "Petrol",
    year: 2024,
    mileage: "8 km/l",
    transmission: "Automatic",
    seating: 5,
    engineCapacity: "6749 cc",
    power: "571 hp",
    torque: "850 Nm",
    topSpeed: "250 km/h",
    acceleration: "0-100 km/h in 4.8s",
    features: ["Spirit of Ecstasy", "Illuminated Grille", "Starlight Headliner", "Magic Carpet Ride"],
    colors: ["Black Diamond", "Arctic White", "Andalusian White", "Jubilee Silver"],
    description: "The pinnacle of automotive luxury. Effortlessly powerful V12 with unparalleled craftsmanship and the famous Magic Carpet Ride.",
    featured: true
  },
  {
    id: "13",
    name: "McLaren 720S",
    brand: "McLaren",
    price: 48000000,
    image: "/src/assets/cars/mclaren-720s.jpg",
    bodyType: "Coupe",
    fuelType: "Petrol",
    year: 2024,
    mileage: "8 km/l",
    transmission: "Automatic",
    seating: 2,
    engineCapacity: "3994 cc",
    power: "720 hp",
    torque: "770 Nm",
    topSpeed: "341 km/h",
    acceleration: "0-100 km/h in 2.9s",
    features: ["Proactive Chassis Control II", "Dihedral Doors", "Folding Driver Display", "Bowers & Wilkins Audio"],
    colors: ["Azores Orange", "Volcano Yellow", "Burton Blue", "Silica White"],
    description: "Supercar perfection. Twin-turbo V8 delivering devastating performance with McLaren's legendary handling and aerodynamic efficiency.",
    featured: true
  },
  {
    id: "14",
    name: "Jaguar F-Type R",
    brand: "Jaguar",
    price: 16500000,
    image: "/src/assets/cars/jaguar-f-type-r.jpg",
    bodyType: "Coupe",
    fuelType: "Petrol",
    year: 2024,
    mileage: "9 km/l",
    transmission: "Automatic",
    seating: 2,
    engineCapacity: "5000 cc",
    power: "575 hp",
    torque: "700 Nm",
    topSpeed: "300 km/h",
    acceleration: "0-100 km/h in 3.7s",
    features: ["Supercharged V8", "Active Sports Exhaust", "Adaptive Dynamics", "Meridian Surround Sound"],
    colors: ["British Racing Green", "Santorini Black", "Fuji White", "Bluefire Blue"],
    description: "British sports car heritage. Supercharged V8 thunder with dramatic styling and pure driving emotion in classic Jaguar tradition.",
    featured: false
  },
  {
    id: "15",
    name: "Lexus LC 500",
    brand: "Lexus",
    price: 18000000,
    image: "/src/assets/cars/lexus-lc-500.jpg",
    bodyType: "Coupe",
    fuelType: "Petrol",
    year: 2024,
    mileage: "10 km/l",
    transmission: "Automatic",
    seating: 4,
    engineCapacity: "4969 cc",
    power: "477 hp",
    torque: "540 Nm",
    topSpeed: "270 km/h",
    acceleration: "0-100 km/h in 4.7s",
    features: ["10-Speed Automatic", "Active Rear Steering", "Mark Levinson Audio", "Carbon Fiber Roof"],
    colors: ["Structural Blue", "Infrared", "Sonic Silver", "White Nova"],
    description: "Japanese grand touring masterpiece. Naturally aspirated V8 paired with stunning design and Lexus' legendary build quality.",
    featured: false
  },
  {
    id: "16",
    name: "Porsche Cayenne Turbo",
    brand: "Porsche",
    price: 19000000,
    image: "/src/assets/cars/porsche-cayenne-turbo.jpg",
    bodyType: "SUV",
    fuelType: "Petrol",
    year: 2024,
    mileage: "10 km/l",
    transmission: "Automatic",
    seating: 5,
    engineCapacity: "3996 cc",
    power: "550 hp",
    torque: "770 Nm",
    topSpeed: "286 km/h",
    acceleration: "0-100 km/h in 3.9s",
    features: ["Sport Chrono Package", "Adaptive Air Suspension", "Rear-Axle Steering", "Porsche Torque Vectoring"],
    colors: ["Volcano Grey", "Carmine Red", "Jet Black", "Chalk"],
    description: "Sports car DNA in SUV form. Twin-turbo V8 with legendary Porsche handling delivering supercar pace with SUV practicality.",
    featured: false
  },
  {
    id: "17",
    name: "BMW 5 Series M Sport",
    brand: "BMW",
    price: 7500000,
    image: "/src/assets/cars/bmw-5-series.jpg",
    bodyType: "Sedan",
    fuelType: "Petrol",
    year: 2024,
    mileage: "12 km/l",
    transmission: "Automatic",
    seating: 5,
    engineCapacity: "2998 cc",
    power: "387 hp",
    torque: "500 Nm",
    topSpeed: "250 km/h",
    acceleration: "0-100 km/h in 4.8s",
    features: ["M Sport Package", "Live Cockpit Professional", "Adaptive M Suspension", "Harman Kardon Sound"],
    colors: ["Phytonic Blue", "Alpine White", "Black Sapphire", "Mineral Grey"],
    description: "Executive sports sedan perfection. Turbocharged inline-six with M Sport styling delivering premium luxury and engaging dynamics.",
    featured: false
  },
  {
    id: "18",
    name: "Mercedes-Benz E-Class AMG Line",
    brand: "Mercedes-Benz",
    price: 8500000,
    image: "/src/assets/cars/mercedes-e-class.jpg",
    bodyType: "Sedan",
    fuelType: "Petrol",
    year: 2024,
    mileage: "13 km/l",
    transmission: "Automatic",
    seating: 5,
    engineCapacity: "1991 cc",
    power: "299 hp",
    torque: "400 Nm",
    topSpeed: "250 km/h",
    acceleration: "0-100 km/h in 5.9s",
    features: ["AMG Line Exterior", "MBUX Infotainment", "Multibeam LED Headlights", "Burmester Surround Sound"],
    colors: ["designo Selenite Grey", "Obsidian Black", "Polar White", "Mojave Silver"],
    description: "German engineering excellence. Turbocharged performance with cutting-edge technology and Mercedes' signature comfort and safety.",
    featured: false
  },
  {
    id: "19",
    name: "Audi A6 Quattro",
    brand: "Audi",
    price: 7000000,
    image: "/src/assets/cars/audi-a6.jpg",
    bodyType: "Sedan",
    fuelType: "Petrol",
    year: 2024,
    mileage: "13 km/l",
    transmission: "Automatic",
    seating: 5,
    engineCapacity: "1984 cc",
    power: "265 hp",
    torque: "370 Nm",
    topSpeed: "250 km/h",
    acceleration: "0-100 km/h in 6.8s",
    features: ["Quattro All-Wheel Drive", "Virtual Cockpit Plus", "Matrix LED Headlights", "MMI Touch Response"],
    colors: ["Mythos Black", "Florett Silver", "Navarra Blue", "Glacier White"],
    description: "Progressive luxury sedan. Quattro all-wheel drive technology with sophisticated design and cutting-edge driver assistance systems.",
    featured: false
  },

  // --- New 81 Cars (ID 20 to 100) ---
  { id: "20", name: "Porsche Taycan Turbo S", brand: "Porsche", price: 25000000, image: "/src/assets/cars/porsche-taycan.jpg", bodyType: "Sedan", fuelType: "Electric", year: 2024, mileage: "463 km", transmission: "Automatic", seating: 4, engineCapacity: "N/A", power: "750 hp", torque: "1050 Nm", topSpeed: "260 km/h", acceleration: "0-100 km/h in 2.8s", features: ["Porsche E-Performance", "Burmester 3D Sound"], colors: ["Frozen Berry", "Neptune Blue"], description: "The electric future of Porsche, offering insane acceleration and sports car handling.", featured: true },
  { id: "21", name: "BMW i7 M70 xDrive", brand: "BMW", price: 21000000, image: "/src/assets/cars/bmw-i7.jpg", bodyType: "Sedan", fuelType: "Electric", year: 2024, mileage: "560 km", transmission: "Automatic", seating: 5, engineCapacity: "N/A", power: "659 hp", torque: "1100 Nm", topSpeed: "250 km/h", acceleration: "0-100 km/h in 3.7s", features: ["BMW Theatre Screen", "Automatic Doors"], colors: ["Tanzanite Blue", "Frozen Deep Grey"], description: "Electrified ultra-luxury with cinematic entertainment for the rear passengers.", featured: false },
  { id: "22", name: "Audi R8 V10 Performance", brand: "Audi", price: 29000000, image: "/src/assets/cars/audi-r8.jpg", bodyType: "Coupe", fuelType: "Petrol", year: 2024, mileage: "7 km/l", transmission: "Automatic", seating: 2, engineCapacity: "5204 cc", power: "620 hp", torque: "580 Nm", topSpeed: "331 km/h", acceleration: "0-100 km/h in 3.1s", features: ["Naturally Aspirated V10", "Carbon Ceramic Brakes"], colors: ["Vegas Yellow", "Suzuka Grey"], description: "The iconic V10 supercar, offering thrilling sound and blistering speed.", featured: true },
  { id: "23", name: "Lamborghini Urus S", brand: "Lamborghini", price: 42000000, image: "/src/assets/cars/lamborghini-urus.jpg", bodyType: "SUV", fuelType: "Petrol", year: 2024, mileage: "8 km/l", transmission: "Automatic", seating: 5, engineCapacity: "3996 cc", power: "666 hp", torque: "850 Nm", topSpeed: "305 km/h", acceleration: "0-100 km/h in 3.5s", features: ["ANIMA Selector", "Off-road capability"], colors: ["Verde Mantis", "Giallo Auge"], description: "The world's first Super Sport Utility Vehicle, blending supercar performance with SUV versatility.", featured: true },
  { id: "24", name: "Ferrari SF90 Stradale", brand: "Ferrari", price: 75000000, image: "/src/assets/cars/ferrari-sf90.jpg", bodyType: "Coupe", fuelType: "Hybrid", year: 2024, mileage: "12 km/l", transmission: "Automatic", seating: 2, engineCapacity: "3990 cc", power: "1000 hp", torque: "800 Nm", topSpeed: "340 km/h", acceleration: "0-100 km/h in 2.5s", features: ["PHEV Technology", "e-AWD", "Assetto Fiorano Package"], colors: ["Rosso Corsa", "Bianco Avus"], description: "Ferrari's first series production Plug-in Hybrid Electric Vehicle (PHEV), delivering 1000 hp.", featured: true },
  { id: "25", name: "Aston Martin Vantage", brand: "Aston Martin", price: 27000000, image: "/src/assets/cars/aston-martin-vantage.jpg", bodyType: "Coupe", fuelType: "Petrol", year: 2024, mileage: "9 km/l", transmission: "Automatic", seating: 2, engineCapacity: "3982 cc", power: "665 hp", torque: "800 Nm", topSpeed: "325 km/h", acceleration: "0-100 km/h in 3.5s", features: ["Aggressive New Styling", "Mercedes-AMG V8"], colors: ["Lime Essence", "Cosmos Orange"], description: "Bold design and brutal power. A true performance predator.", featured: false },
  { id: "26", name: "Maserati GranTurismo", brand: "Maserati", price: 23000000, image: "/src/assets/cars/maserati-granturismo.jpg", bodyType: "Coupe", fuelType: "Petrol", year: 2024, mileage: "9 km/l", transmission: "Automatic", seating: 4, engineCapacity: "3000 cc", power: "550 hp", torque: "650 Nm", topSpeed: "320 km/h", acceleration: "0-100 km/h in 3.5s", features: ["Nettuno V6 Engine", "Comfort and Speed"], colors: ["Grigio Cangiante", "Rosso Granturismo"], description: "The return of the iconic Italian Grand Tourer with the powerful Nettuno V6 engine.", featured: false },
  { id: "27", name: "Bentley Flying Spur", brand: "Bentley", price: 50000000, image: "/src/assets/cars/bentley-flying-spur.jpg", bodyType: "Sedan", fuelType: "Petrol", year: 2024, mileage: "8 km/l", transmission: "Automatic", seating: 4, engineCapacity: "5950 cc", power: "635 hp", torque: "900 Nm", topSpeed: "333 km/h", acceleration: "0-100 km/h in 3.8s", features: ["Retractable Flying B", "Electronic All-Wheel Steering"], colors: ["Neptune", "Dark Sapphire"], description: "The ultimate luxury sedan, combining limousine comfort with sports car performance.", featured: true },
  { id: "28", name: "Rolls-Royce Cullinan", brand: "Rolls-Royce", price: 69500000, image: "/src/assets/cars/rolls-royce-cullinan.jpg", bodyType: "SUV", fuelType: "Petrol", year: 2024, mileage: "6 km/l", transmission: "Automatic", seating: 5, engineCapacity: "6750 cc", power: "571 hp", torque: "850 Nm", topSpeed: "250 km/h", acceleration: "0-100 km/h in 5.2s", features: ["The Clasp", "Recreation Module", "Off-Road Mode"], colors: ["Tuscan Sun", "Black Diamond"], description: "The 'King of the Mountain' - Rolls-Royce's first and most luxurious SUV.", featured: true },
  { id: "29", name: "McLaren Artura", brand: "McLaren", price: 39000000, image: "/src/assets/cars/mclaren-artura.jpg", bodyType: "Coupe", fuelType: "Hybrid", year: 2024, mileage: "15 km/l", transmission: "Automatic", seating: 2, engineCapacity: "3000 cc", power: "680 hp", torque: "720 Nm", topSpeed: "330 km/h", acceleration: "0-100 km/h in 3.0s", features: ["High-Performance Hybrid", "Carbon Fibre Monocoque"], colors: ["Flux Green", "Silica White"], description: "A high-performance hybrid supercar that defines a new era for McLaren.", featured: false },
  { id: "30", name: "Porsche 718 Cayman GT4 RS", brand: "Porsche", price: 23500000, image: "/src/assets/cars/porsche-gt4rs.jpg", bodyType: "Coupe", fuelType: "Petrol", year: 2024, mileage: "8 km/l", transmission: "Automatic", seating: 2, engineCapacity: "4000 cc", power: "500 hp", torque: "450 Nm", topSpeed: "315 km/h", acceleration: "0-100 km/h in 3.4s", features: ["Mid-Engine Layout", "Track-focused suspension"], colors: ["Shark Blue", "Arctic Grey"], description: "The ultimate track machine. Naturally aspirated flat-six, pure sound, and extreme downforce.", featured: false },
  { id: "31", name: "BMW M5 CS", brand: "BMW", price: 19500000, image: "/src/assets/cars/bmw-m5cs.jpg", bodyType: "Sedan", fuelType: "Petrol", year: 2024, mileage: "8 km/l", transmission: "Automatic", seating: 4, engineCapacity: "4395 cc", power: "635 hp", torque: "750 Nm", topSpeed: "305 km/h", acceleration: "0-100 km/h in 3.0s", features: ["Limited Edition", "Carbon Bonnet and Seats"], colors: ["Frozen Deep Green", "Brands Hatch Grey"], description: "The most powerful and fastest M5 ever built, lightweight and track-ready.", featured: true },
  { id: "32", name: "Mercedes-AMG SL 63", brand: "Mercedes-Benz", price: 21500000, image: "/src/assets/cars/mercedes-sl63.jpg", bodyType: "Convertible", fuelType: "Petrol", year: 2024, mileage: "9 km/l", transmission: "Automatic", seating: 4, engineCapacity: "3982 cc", power: "585 hp", torque: "800 Nm", topSpeed: "315 km/h", acceleration: "0-100 km/h in 3.6s", features: ["Soft-top Convertible", "Active Ride Control"], colors: ["Hyper Blue", "MANUFAKTUR Alpine Grey"], description: "The return of the iconic SL, now with AMG performance and all-wheel drive.", featured: false },
  { id: "33", name: "Audi RS 7 Sportback", brand: "Audi", price: 18500000, image: "/src/assets/cars/audi-rs7.jpg", bodyType: "Sedan", fuelType: "Petrol", year: 2024, mileage: "9 km/l", transmission: "Automatic", seating: 5, engineCapacity: "3996 cc", power: "600 hp", torque: "800 Nm", topSpeed: "305 km/h", acceleration: "0-100 km/h in 3.6s", features: ["Sportback Design", "Dynamic Ride Control"], colors: ["Nardo Grey", "Sebring Black"], description: "A high-performance executive saloon with stunning coupe styling.", featured: false },
  { id: "34", name: "Ferrari Portofino M", brand: "Ferrari", price: 39500000, image: "/src/assets/cars/ferrari-portofino.jpg", bodyType: "Convertible", fuelType: "Petrol", year: 2024, mileage: "8 km/l", transmission: "Automatic", seating: 4, engineCapacity: "3855 cc", power: "620 hp", torque: "760 Nm", topSpeed: "320 km/h", acceleration: "0-100 km/h in 3.4s", features: ["Retractable Hard Top", "Manettino Race Mode"], colors: ["Rosso Portofino", "Verde British"], description: "The 'Modificata' version of the versatile Ferrari GT convertible.", featured: false },
  { id: "35", name: "Tesla Model X Plaid", brand: "Tesla", price: 15500000, image: "/src/assets/cars/tesla-model-x.jpg", bodyType: "SUV", fuelType: "Electric", year: 2024, mileage: "536 km", transmission: "Automatic", seating: 7, engineCapacity: "N/A", power: "1020 hp", torque: "1420 Nm", topSpeed: "262 km/h", acceleration: "0-100 km/h in 2.6s", features: ["Falcon Wing Doors", "Yoke Steering"], colors: ["Deep Blue", "Silver Metallic"], description: "The fastest and most capable SUV, featuring futuristic Falcon Wing Doors.", featured: true },
  { id: "36", name: "Lamborghini Huracán STO", brand: "Lamborghini", price: 49000000, image: "/src/assets/cars/lamborghini-sto.jpg", bodyType: "Coupe", fuelType: "Petrol", year: 2024, mileage: "6 km/l", transmission: "Automatic", seating: 2, engineCapacity: "5204 cc", power: "640 hp", torque: "565 Nm", topSpeed: "310 km/h", acceleration: "0-100 km/h in 3.0s", features: ["Super Trofeo Omologata", "Extreme Aero"], colors: ["Blu Laufey", "Arancio California"], description: "A road-homologated race car inspired by Lamborghini Huracán Super Trofeo Evo.", featured: true },
  { id: "37", name: "Rolls-Royce Spectre", brand: "Rolls-Royce", price: 75000000, image: "/src/assets/cars/rolls-royce-spectre.jpg", bodyType: "Coupe", fuelType: "Electric", year: 2024, mileage: "520 km", transmission: "Automatic", seating: 4, engineCapacity: "N/A", power: "584 hp", torque: "900 Nm", topSpeed: "250 km/h", acceleration: "0-100 km/h in 4.5s", features: ["First Electric Rolls-Royce", "Split Headlights"], colors: ["Wraithe Silver", "Chartreuse"], description: "The world's first Ultra-Luxury Electric Super Coupé.", featured: true },
  { id: "38", name: "Bentley Bentayga Speed", brand: "Bentley", price: 48000000, image: "/src/assets/cars/bentley-bentayga.jpg", bodyType: "SUV", fuelType: "Petrol", year: 2024, mileage: "9 km/l", transmission: "Automatic", seating: 5, engineCapacity: "5950 cc", power: "635 hp", torque: "900 Nm", topSpeed: "306 km/h", acceleration: "0-100 km/h in 3.9s", features: ["W12 Engine", "Bentley Dynamic Ride"], colors: ["Extreme Silver", "Verdant"], description: "The fastest production SUV ever made, blending performance and luxury.", featured: false },
  { id: "39", name: "McLaren GT", brand: "McLaren", price: 34000000, image: "/src/assets/cars/mclaren-gt.jpg", bodyType: "Coupe", fuelType: "Petrol", year: 2024, mileage: "9 km/l", transmission: "Automatic", seating: 2, engineCapacity: "4000 cc", power: "620 hp", torque: "630 Nm", topSpeed: "326 km/h", acceleration: "0-100 km/h in 3.2s", features: ["Supercar Handling", "Luxurious Cabin"], colors: ["Satin Black", "Burnished Copper"], description: "A high-performance grand tourer designed for long-distance comfort.", featured: false },
  { id: "40", name: "Porsche 911 GT3", brand: "Porsche", price: 31000000, image: "/src/assets/cars/porsche-gt3.jpg", bodyType: "Coupe", fuelType: "Petrol", year: 2024, mileage: "7 km/l", transmission: "Manual", seating: 2, engineCapacity: "4000 cc", power: "510 hp", torque: "470 Nm", topSpeed: "320 km/h", acceleration: "0-100 km/h in 3.4s", features: ["Swan-Neck Rear Wing", "Double Wishbone Front Axle"], colors: ["Python Green", "GT Silver"], description: "A true track car for the road, engineered for maximum performance.", featured: true },
  { id: "41", name: "BMW X7 M50i", brand: "BMW", price: 18000000, image: "/src/assets/cars/bmw-x7.jpg", bodyType: "SUV", fuelType: "Petrol", year: 2024, mileage: "10 km/l", transmission: "Automatic", seating: 7, engineCapacity: "4395 cc", power: "530 hp", torque: "750 Nm", topSpeed: "250 km/h", acceleration: "0-100 km/h in 4.7s", features: ["7 Seater Luxury", "Sky Lounge Panoramic Roof"], colors: ["Mineral White", "Arctic Grey"], description: "The flagship luxury SUV from BMW, combining space and V8 power.", featured: false },
  { id: "42", name: "Mercedes-AMG GT 63 S", brand: "Mercedes-Benz", price: 23500000, image: "/src/assets/cars/mercedes-amg-gt63s.jpg", bodyType: "Sedan", fuelType: "Petrol", year: 2024, mileage: "8 km/l", transmission: "Automatic", seating: 5, engineCapacity: "3982 cc", power: "639 hp", torque: "900 Nm", topSpeed: "315 km/h", acceleration: "0-100 km/h in 3.2s", features: ["4-Door Coupe", "Drift Mode"], colors: ["AMG Green Hell Magno", "Obsidian Black"], description: "A four-door coupe with the performance heart of an AMG GT.", featured: true },
  { id: "43", name: "Audi e-tron GT", brand: "Audi", price: 16000000, image: "/src/assets/cars/audi-etron-gt.jpg", bodyType: "Sedan", fuelType: "Electric", year: 2024, mileage: "500 km", transmission: "Automatic", seating: 5, engineCapacity: "N/A", power: "530 hp", torque: "640 Nm", topSpeed: "245 km/h", acceleration: "0-100 km/h in 4.1s", features: ["800-volt charging", "Virtual Cockpit"], colors: ["Suzuka Gray", "Tango Red"], description: "Stunning electric grand tourer with daily usability and fast charging.", featured: false },
  { id: "44", name: "Ferrari F8 Tributo", brand: "Ferrari", price: 43000000, image: "/src/assets/cars/ferrari-f8.jpg", bodyType: "Coupe", fuelType: "Petrol", year: 2024, mileage: "7 km/l", transmission: "Automatic", seating: 2, engineCapacity: "3902 cc", power: "720 hp", torque: "770 Nm", topSpeed: "340 km/h", acceleration: "0-100 km/h in 2.9s", features: ["V8 Turbo", "S-Duct"], colors: ["Rosso Corsa", "Giallo Modena"], description: "A tribute to the most powerful V8 in Ferrari history.", featured: true },
  { id: "45", name: "Aston Martin DBS Superleggera", brand: "Aston Martin", price: 55000000, image: "/src/assets/cars/aston-martin-dbs.jpg", bodyType: "Coupe", fuelType: "Petrol", year: 2024, mileage: "7 km/l", transmission: "Automatic", seating: 4, engineCapacity: "5204 cc", power: "715 hp", torque: "900 Nm", topSpeed: "340 km/h", acceleration: "0-100 km/h in 3.4s", features: ["Twin-Turbo V12", "Carbon Fibre Body Panels"], colors: ["Xenon Grey", "Satin Black"], description: "The ultimate production Aston Martin, a brutal yet beautiful Super GT.", featured: true },
  { id: "46", name: "Maserati Levante Trofeo", brand: "Maserati", price: 17500000, image: "/src/assets/cars/maserati-levante.jpg", bodyType: "SUV", fuelType: "Petrol", year: 2024, mileage: "7 km/l", transmission: "Automatic", seating: 5, engineCapacity: "3799 cc", power: "580 hp", torque: "730 Nm", topSpeed: "302 km/h", acceleration: "0-100 km/h in 4.1s", features: ["V8 Engine", "Corsa Drive Mode"], colors: ["Bianco Alpi", "Blu Emozione"], description: "The fastest Levante ever, built around a powerful twin-turbo V8 engine.", featured: false },
  { id: "47", name: "Land Rover Defender 110 V8", brand: "Land Rover", price: 14500000, image: "/src/assets/cars/land-rover-v8.jpg", bodyType: "SUV", fuelType: "Petrol", year: 2024, mileage: "9 km/l", transmission: "Automatic", seating: 5, engineCapacity: "4999 cc", power: "525 hp", torque: "625 Nm", topSpeed: "240 km/h", acceleration: "0-100 km/h in 5.2s", features: ["Pivi Pro Infotainment", "Terrain Response"], colors: ["Carpathian Grey", "Gondwana Stone"], description: "The rugged icon reimagined, now with a supercharged V8 engine.", featured: false },
  { id: "48", name: "Rolls-Royce Phantom", brand: "Rolls-Royce", price: 95000000, image: "/src/assets/cars/rolls-royce-phantom.jpg", bodyType: "Sedan", fuelType: "Petrol", year: 2024, mileage: "6 km/l", transmission: "Automatic", seating: 5, engineCapacity: "6750 cc", power: "571 hp", torque: "900 Nm", topSpeed: "250 km/h", acceleration: "0-100 km/h in 5.3s", features: ["The Gallery", "Starlight Headliner", "Magic Carpet Ride"], colors: ["Black Diamond", "English White"], description: "The pinnacle of Rolls-Royce luxury, a timeless icon of opulence.", featured: true },
  { id: "49", name: "Bentley Flying Spur Hybrid", brand: "Bentley", price: 40000000, image: "/src/assets/cars/bentley-flying-spur-hyb.jpg", bodyType: "Sedan", fuelType: "Hybrid", year: 2024, mileage: "30 km/l", transmission: "Automatic", seating: 4, engineCapacity: "2894 cc", power: "536 hp", torque: "750 Nm", topSpeed: "285 km/h", acceleration: "0-100 km/h in 4.3s", features: ["Hybrid Efficiency", "Silent Start"], colors: ["Onyx", "Sequin Blue"], description: "The most environmentally friendly Bentley, offering silent, effortless propulsion.", featured: false },
  { id: "50", name: "BMW M8 Competition", brand: "BMW", price: 21500000, image: "/src/assets/cars/bmw-m8.jpg", bodyType: "Coupe", fuelType: "Petrol", year: 2024, mileage: "9 km/l", transmission: "Automatic", seating: 4, engineCapacity: "4395 cc", power: "625 hp", torque: "750 Nm", topSpeed: "305 km/h", acceleration: "0-100 km/h in 3.2s", features: ["M xDrive", "M Carbon Ceramic Brakes"], colors: ["Isle of Man Green", "Marina Bay Blue"], description: "The ultimate performance coupe, blending M power with luxury GT appeal.", featured: true },
  { id: "51", name: "Mercedes-AMG GT Black Series", brand: "Mercedes-Benz", price: 58000000, image: "/src/assets/cars/mercedes-amg-gt-black.jpg", bodyType: "Coupe", fuelType: "Petrol", year: 2024, mileage: "6 km/l", transmission: "Automatic", seating: 2, engineCapacity: "3982 cc", power: "730 hp", torque: "800 Nm", topSpeed: "325 km/h", acceleration: "0-100 km/h in 3.2s", features: ["Flat-Plane Crank V8", "Adjustable Coilover Suspension"], colors: ["Magno Grey", "AMG Green Hell Magno"], description: "The pinnacle of the AMG GT line, a true race car for the road.", featured: true },
  { id: "52", name: "Porsche 911 Dakar", brand: "Porsche", price: 29500000, image: "/src/assets/cars/porsche-911-dakar.jpg", bodyType: "Coupe", fuelType: "Petrol", year: 2024, mileage: "9 km/l", transmission: "Automatic", seating: 2, engineCapacity: "2981 cc", power: "480 hp", torque: "570 Nm", topSpeed: "240 km/h", acceleration: "0-100 km/h in 3.4s", features: ["Rallye Design Package", "Increased Ground Clearance"], colors: ["Shade Green", "White/Blue Rallye"], description: "A limited-edition 911 built for off-road adventure.", featured: false },
  { id: "53", name: "BMW M4 CSL", brand: "BMW", price: 18500000, image: "/src/assets/cars/bmw-m4csl.jpg", bodyType: "Coupe", fuelType: "Petrol", year: 2024, mileage: "9 km/l", transmission: "Automatic", seating: 2, engineCapacity: "2993 cc", power: "550 hp", torque: "650 Nm", topSpeed: "307 km/h", acceleration: "0-100 km/h in 3.7s", features: ["Coupe Sport Lightweight", "Weight Reduction"], colors: ["Frozen Brooklyn Grey", "Alpine White"], description: "A limited-run, lightweight, high-performance coupe.", featured: false },
  { id: "54", name: "Audi RS 6 Avant", brand: "Audi", price: 17000000, image: "/src/assets/cars/audi-rs6.jpg", bodyType: "Wagon", fuelType: "Petrol", year: 2024, mileage: "9 km/l", transmission: "Automatic", seating: 5, engineCapacity: "3996 cc", power: "600 hp", torque: "800 Nm", topSpeed: "305 km/h", acceleration: "0-100 km/h in 3.6s", features: ["Practical Supercar", "Dynamic All-Wheel Steering"], colors: ["Nardo Grey", "Sebring Black"], description: "The ultimate sleeper: supercar performance in a family wagon body.", featured: false },
  { id: "55", name: "Jaguar F-PACE SVR", brand: "Jaguar", price: 13500000, image: "/src/assets/cars/jaguar-fpace-svr.jpg", bodyType: "SUV", fuelType: "Petrol", year: 2024, mileage: "8 km/l", transmission: "Automatic", seating: 5, engineCapacity: "4999 cc", power: "550 hp", torque: "700 Nm", topSpeed: "286 km/h", acceleration: "0-100 km/h in 4.0s", features: ["Supercharged V8", "SVR Tuning"], colors: ["Satin Eiger Grey", "Ultra Blue"], description: "A performance SUV with a thunderous V8 engine and refined handling.", featured: false },
  { id: "56", name: "Lexus RZ 450e", brand: "Lexus", price: 8500000, image: "/src/assets/cars/lexus-rz450e.jpg", bodyType: "SUV", fuelType: "Electric", year: 2024, mileage: "440 km", transmission: "Automatic", seating: 5, engineCapacity: "N/A", power: "308 hp", torque: "435 Nm", topSpeed: "160 km/h", acceleration: "0-100 km/h in 5.6s", features: ["DIRECT4 AWD", "Yoke Steering Option"], colors: ["Cloudburst Gray", "Iridium"], description: "Lexus's dedicated battery-electric SUV, focusing on comfort and refinement.", featured: false },
  { id: "57", name: "Porsche Panamera Turbo S E-Hybrid", brand: "Porsche", price: 28000000, image: "/src/assets/cars/porsche-panamera-hyb.jpg", bodyType: "Sedan", fuelType: "Hybrid", year: 2024, mileage: "25 km/l", transmission: "Automatic", seating: 4, engineCapacity: "4000 cc", power: "700 hp", torque: "870 Nm", topSpeed: "315 km/h", acceleration: "0-100 km/h in 3.2s", features: ["E-Hybrid Power", "Executive Length Option"], colors: ["Jet Black", "Volcano Grey"], description: "Luxury sedan with the heart of a supercar, enhanced by hybrid technology.", featured: false },
  { id: "58", name: "Tesla Cybertruck", brand: "Tesla", price: 14000000, image: "/src/assets/cars/tesla-cybertruck.jpg", bodyType: "SUV", fuelType: "Electric", year: 2024, mileage: "547 km", transmission: "Automatic", seating: 6, engineCapacity: "N/A", power: "845 hp", torque: "1390 Nm", topSpeed: "209 km/h", acceleration: "0-100 km/h in 2.6s", features: ["Exoskeleton Body", "Bulletproof Glass"], colors: ["Stainless Steel"], description: "Radical, futuristic pickup truck with polarizing design and immense power.", featured: true },
  { id: "59", name: "Lamborghini Tecnica", brand: "Lamborghini", price: 41000000, image: "/src/assets/cars/lamborghini-tecnica.jpg", bodyType: "Coupe", fuelType: "Petrol", year: 2024, mileage: "7 km/l", transmission: "Automatic", seating: 2, engineCapacity: "5204 cc", power: "640 hp", torque: "565 Nm", topSpeed: "325 km/h", acceleration: "0-100 km/h in 3.2s", features: ["Rear-Wheel Drive", "Track and Road Focus"], colors: ["Grigio Titans", "Rosso Mars"], description: "The connection between road and track, balancing speed and usability.", featured: false },
  { id: "60", name: "Mercedes-AMG ONE", brand: "Mercedes-Benz", price: 150000000, image: "/src/assets/cars/mercedes-amg-one.jpg", bodyType: "Coupe", fuelType: "Hybrid", year: 2024, mileage: "N/A", transmission: "Automatic", seating: 2, engineCapacity: "1600 cc", power: "1063 hp", torque: "N/A", topSpeed: "350 km/h", acceleration: "0-100 km/h in 2.9s", features: ["Formula 1 Engine", "Active Aerodynamics"], colors: ["Silver Arrows Livery", "Black"], description: "A Formula 1 car for the road, limited production hypercar.", featured: true },
  { id: "61", name: "Ferrari 296 GTB", brand: "Ferrari", price: 48000000, image: "/src/assets/cars/ferrari-296gtb.jpg", bodyType: "Coupe", fuelType: "Hybrid", year: 2024, mileage: "15 km/l", transmission: "Automatic", seating: 2, engineCapacity: "2992 cc", power: "830 hp", torque: "740 Nm", topSpeed: "330 km/h", acceleration: "0-100 km/h in 2.9s", features: ["V6 Hybrid", "Aero Bridge"], colors: ["Rosso Imola", "Verde Scandal"], description: "The new V6 hybrid revolution, blending electrification with pure emotion.", featured: true },
  { id: "62", name: "Aston Martin DBX 707", brand: "Aston Martin", price: 36000000, image: "/src/assets/cars/aston-martin-dbx707.jpg", bodyType: "SUV", fuelType: "Petrol", year: 2024, mileage: "8 km/l", transmission: "Automatic", seating: 5, engineCapacity: "3982 cc", power: "707 hp", torque: "900 Nm", topSpeed: "310 km/h", acceleration: "0-100 km/h in 3.3s", features: ["Extreme SUV Power", "Carbon Ceramic Brakes"], colors: ["Satin Titanium Grey", "Apollo Green"], description: "The ultimate luxury SUV, offering class-leading power and performance.", featured: false },
  { id: "63", name: "Maserati Ghibli Trofeo", brand: "Maserati", price: 14500000, image: "/src/assets/cars/maserati-ghibli.jpg", bodyType: "Sedan", fuelType: "Petrol", year: 2024, mileage: "9 km/l", transmission: "Automatic", seating: 5, engineCapacity: "3799 cc", power: "580 hp", torque: "730 Nm", topSpeed: "326 km/h", acceleration: "0-100 km/h in 4.3s", features: ["V8 Performance", "Aggressive Styling"], colors: ["Blu Passione", "Bianco Alpino"], description: "The Italian executive sedan, infused with the powerful Trofeo V8 engine.", featured: false },
  { id: "64", name: "Bentley Continental GTC", brand: "Bentley", price: 46000000, image: "/src/assets/cars/bentley-cont-gtc.jpg", bodyType: "Convertible", fuelType: "Petrol", year: 2024, mileage: "8 km/l", transmission: "Automatic", seating: 4, engineCapacity: "4000 cc", power: "550 hp", torque: "770 Nm", topSpeed: "318 km/h", acceleration: "0-100 km/h in 4.1s", features: ["Convertible Top", "Neck Warmers"], colors: ["Jetstream II", "Dragon Red II"], description: "The convertible version of the luxury Grand Tourer, perfect for open-air cruising.", featured: false },
  { id: "65", name: "Rolls-Royce Dawn", brand: "Rolls-Royce", price: 62000000, image: "/src/assets/cars/rolls-royce-dawn.jpg", bodyType: "Convertible", fuelType: "Petrol", year: 2024, mileage: "7 km/l", transmission: "Automatic", seating: 4, engineCapacity: "6592 cc", power: "571 hp", torque: "820 Nm", topSpeed: "250 km/h", acceleration: "0-100 km/h in 4.9s", features: ["Fastest Roof Operation", "Open-Top Luxury"], colors: ["Midnight Sapphire", "Arctic White"], description: "The ultimate open-top driving experience, effortlessly elegant.", featured: true },
  { id: "66", name: "McLaren 765LT", brand: "McLaren", price: 55000000, image: "/src/assets/cars/mclaren-765lt.jpg", bodyType: "Coupe", fuelType: "Petrol", year: 2024, mileage: "7 km/l", transmission: "Automatic", seating: 2, engineCapacity: "3994 cc", power: "765 hp", torque: "800 Nm", topSpeed: "330 km/h", acceleration: "0-100 km/h in 2.8s", features: ["Longtail Design", "Titanium Exhaust"], colors: ["Sarthe Grey", "Fizzy Orange"], description: "A limited-run Longtail hypercar focused on lightweight track dominance.", featured: true },
  { id: "67", name: "BMW i4 M50", brand: "BMW", price: 8000000, image: "/src/assets/cars/bmw-i4m50.jpg", bodyType: "Sedan", fuelType: "Electric", year: 2024, mileage: "520 km", transmission: "Automatic", seating: 5, engineCapacity: "N/A", power: "544 hp", torque: "795 Nm", topSpeed: "225 km/h", acceleration: "0-100 km/h in 3.9s", features: ["M Performance Electric", "Curved Display"], colors: ["Sanremo Green", "Brooklyn Grey"], description: "The first all-electric M car, blending daily usability with M power.", featured: false },
  { id: "68", name: "Mercedes-Benz S-Class Maybach", brand: "Mercedes-Benz", price: 29000000, image: "/src/assets/cars/mercedes-maybach.jpg", bodyType: "Sedan", fuelType: "Petrol", year: 2024, mileage: "8 km/l", transmission: "Automatic", seating: 4, engineCapacity: "5980 cc", power: "612 hp", torque: "900 Nm", topSpeed: "250 km/h", acceleration: "0-100 km/h in 4.5s", features: ["V12 Engine", "Executive Rear Seats"], colors: ["Obsidian Black/Mojave Silver Two-Tone"], description: "The ultimate chauffeur-driven luxury, offering unparalleled rear-seat opulence.", featured: true },
  { id: "69", name: "Audi RS Q8", brand: "Audi", price: 17000000, image: "/src/assets/cars/audi-rsq8.jpg", bodyType: "SUV", fuelType: "Petrol", year: 2024, mileage: "8 km/l", transmission: "Automatic", seating: 5, engineCapacity: "3996 cc", power: "600 hp", torque: "800 Nm", topSpeed: "305 km/h", acceleration: "0-100 km/h in 3.8s", features: ["Coupé SUV Styling", "Active Roll Stabilization"], colors: ["Tango Red", "Daytona Grey"], description: "Audi's flagship performance SUV, combining utility and race-track ability.", featured: false },
  { id: "70", name: "Jaguar I-PACE", brand: "Jaguar", price: 11000000, image: "/src/assets/cars/jaguar-ipace.jpg", bodyType: "SUV", fuelType: "Electric", year: 2024, mileage: "470 km", transmission: "Automatic", seating: 5, engineCapacity: "N/A", power: "400 hp", torque: "696 Nm", topSpeed: "200 km/h", acceleration: "0-100 km/h in 4.8s", features: ["First Electric Jaguar", "Pivi Pro"], colors: ["Fuji White", "Eiger Grey"], description: "Jaguar's groundbreaking electric performance SUV.", featured: false },
  { id: "71", name: "Lexus LS 500h", brand: "Lexus", price: 19000000, image: "/src/assets/cars/lexus-ls500h.jpg", bodyType: "Sedan", fuelType: "Hybrid", year: 2024, mileage: "15 km/l", transmission: "Automatic", seating: 5, engineCapacity: "3456 cc", power: "354 hp", torque: "350 Nm", topSpeed: "250 km/h", acceleration: "0-100 km/h in 5.4s", features: ["Multi-Stage Hybrid System", "Kiriko Glass Trim"], colors: ["Manganese Luster", "Sonic Quartz"], description: "The flagship Lexus sedan, offering unmatched comfort and hybrid efficiency.", featured: false },
  { id: "72", name: "Porsche 911 GT2 RS", brand: "Porsche", price: 45000000, image: "/src/assets/cars/porsche-gt2rs.jpg", bodyType: "Coupe", fuelType: "Petrol", year: 2024, mileage: "6 km/l", transmission: "Automatic", seating: 2, engineCapacity: "3800 cc", power: "700 hp", torque: "750 Nm", topSpeed: "340 km/h", acceleration: "0-100 km/h in 2.8s", features: ["Widowmaker", "Weissach Package"], colors: ["Lava Orange", "Viper Green"], description: "The most powerful road-going 911 ever produced, track monster.", featured: true },
  { id: "73", name: "Tesla Model 3 Performance", brand: "Tesla", price: 6500000, image: "/src/assets/cars/tesla-model3.jpg", bodyType: "Sedan", fuelType: "Electric", year: 2024, mileage: "510 km", transmission: "Automatic", seating: 5, engineCapacity: "N/A", power: "450 hp", torque: "639 Nm", topSpeed: "261 km/h", acceleration: "0-100 km/h in 3.3s", features: ["Track Mode", "Dual Motor AWD"], colors: ["Midnight Silver", "Solid Black"], description: "The performance version of the compact electric sedan.", featured: false },
  { id: "74", name: "Lamborghini Huracán Performante", brand: "Lamborghini", price: 39000000, image: "/src/assets/cars/lamborghini-perf.jpg", bodyType: "Coupe", fuelType: "Petrol", year: 2024, mileage: "7 km/l", transmission: "Automatic", seating: 2, engineCapacity: "5204 cc", power: "640 hp", torque: "600 Nm", topSpeed: "325 km/h", acceleration: "0-100 km/h in 2.9s", features: ["ALA Aerodynamics", "Forged Composites"], colors: ["Arancio Borealis", "Verde Mantis"], description: "Record-setting Nürburgring Nordschleife car with advanced aero.", featured: true },
  { id: "75", name: "Ferrari 812 Superfast", brand: "Ferrari", price: 57000000, image: "/src/assets/cars/ferrari-812.jpg", bodyType: "Coupe", fuelType: "Petrol", year: 2024, mileage: "6 km/l", transmission: "Automatic", seating: 2, engineCapacity: "6496 cc", power: "800 hp", torque: "718 Nm", topSpeed: "340 km/h", acceleration: "0-100 km/h in 2.9s", features: ["V12 Naturally Aspirated", "Electric Power Steering"], colors: ["Rosso Berlinetta", "Grigio Alloy"], description: "Front-engined V12 masterpiece, offering exhilarating performance.", featured: true },
  { id: "76", name: "Aston Martin DB12", brand: "Aston Martin", price: 38000000, image: "/src/assets/cars/aston-martin-db12.jpg", bodyType: "Coupe", fuelType: "Petrol", year: 2024, mileage: "9 km/l", transmission: "Automatic", seating: 4, engineCapacity: "3982 cc", power: "680 hp", torque: "800 Nm", topSpeed: "325 km/h", acceleration: "0-100 km/h in 3.6s", features: ["Super Tourer", "Enhanced Infotainment"], colors: ["Iridescent Emerald", "Satin Aston Martin Green"], description: "A high-performance luxury Super Tourer with aggressive styling.", featured: false },
  { id: "77", name: "Maserati Quattroporte Trofeo", brand: "Maserati", price: 18500000, image: "/src/assets/cars/maserati-quattroporte.jpg", bodyType: "Sedan", fuelType: "Petrol", year: 2024, mileage: "9 km/l", transmission: "Automatic", seating: 5, engineCapacity: "3799 cc", power: "580 hp", torque: "730 Nm", topSpeed: "326 km/h", acceleration: "0-100 km/h in 4.5s", features: ["Flagship Sedan", "V8 Power"], colors: ["Blu Sofisticato", "Nero Ribelle"], description: "The fastest Quattroporte ever, combining Italian style and V8 muscle.", featured: false },
  { id: "78", name: "Bentley Azure", brand: "Bentley", price: 47000000, image: "/src/assets/cars/bentley-azure.jpg", bodyType: "Convertible", fuelType: "Petrol", year: 2024, mileage: "8 km/l", transmission: "Automatic", seating: 4, engineCapacity: "4000 cc", power: "550 hp", torque: "770 Nm", topSpeed: "318 km/h", acceleration: "0-100 km/h in 4.1s", features: ["W12/V8 Option", "Open-Top Luxury"], colors: ["Midnight Emerald", "Black Crystal"], description: "The ultimate four-seat convertible, blending performance and open-air luxury.", featured: false },
  { id: "79", name: "Rolls-Royce Wraith", brand: "Rolls-Royce", price: 58000000, image: "/src/assets/cars/rolls-royce-wraith.jpg", bodyType: "Coupe", fuelType: "Petrol", year: 2024, mileage: "7 km/l", transmission: "Automatic", seating: 4, engineCapacity: "6592 cc", power: "632 hp", torque: "870 Nm", topSpeed: "250 km/h", acceleration: "0-100 km/h in 4.6s", features: ["Fastback Design", "Starlight Headliner"], colors: ["Midnight Sapphire", "Tungsten"], description: "The most powerful and driver-focused Rolls-Royce ever produced.", featured: true },
  { id: "80", name: "McLaren 600LT", brand: "McLaren", price: 37000000, image: "/src/assets/cars/mclaren-600lt.jpg", bodyType: "Coupe", fuelType: "Petrol", year: 2024, mileage: "8 km/l", transmission: "Automatic", seating: 2, engineCapacity: "3799 cc", power: "600 hp", torque: "620 Nm", topSpeed: "324 km/h", acceleration: "0-100 km/h in 2.9s", features: ["Top-Exit Exhausts", "Track-Focused Chassis"], colors: ["Chicane Grey", "Myan Orange"], description: "A Longtail designed for ferocious track performance and road legality.", featured: false },
  { id: "81", name: "Porsche 911 Targa 4S", brand: "Porsche", price: 25500000, image: "/src/assets/cars/porsche-targa.jpg", bodyType: "Convertible", fuelType: "Petrol", year: 2024, mileage: "10 km/l", transmission: "Automatic", seating: 4, engineCapacity: "2981 cc", power: "450 hp", torque: "530 Nm", topSpeed: "304 km/h", acceleration: "0-100 km/h in 3.6s", features: ["Automatic Targa Roof", "AWD"], colors: ["Agate Grey", "Dolomite Silver"], description: "Classic Targa styling with modern AWD performance.", featured: false },
  { id: "82", name: "BMW M2 Competition", brand: "BMW", price: 11000000, image: "/src/assets/cars/bmw-m2.jpg", bodyType: "Coupe", fuelType: "Petrol", year: 2024, mileage: "10 km/l", transmission: "Manual", seating: 4, engineCapacity: "2993 cc", power: "460 hp", torque: "550 Nm", topSpeed: "280 km/h", acceleration: "0-100 km/h in 4.1s", features: ["Compact M Car", "Rear-Wheel Drive"], colors: ["Zandvoort Blue", "Black Sapphire"], description: "The most compact and agile M car, built for driving enthusiasts.", featured: false },
  { id: "83", name: "Mercedes-AMG C 63 S E Performance", brand: "Mercedes-Benz", price: 16000000, image: "/src/assets/cars/mercedes-c63s-hyb.jpg", bodyType: "Sedan", fuelType: "Hybrid", year: 2024, mileage: "15 km/l", transmission: "Automatic", seating: 5, engineCapacity: "1991 cc", power: "680 hp", torque: "1020 Nm", topSpeed: "250 km/h", acceleration: "0-100 km/h in 3.4s", features: ["F1-derived Hybrid", "All-Wheel Drive"], colors: ["High-Tech Silver", "Obsidian Black"], description: "The high-performance hybrid C-Class, packing immense torque.", featured: false },
  { id: "84", name: "Audi TT RS", brand: "Audi", price: 10500000, image: "/src/assets/cars/audi-ttrs.jpg", bodyType: "Coupe", fuelType: "Petrol", year: 2024, mileage: "11 km/l", transmission: "Automatic", seating: 4, engineCapacity: "2480 cc", power: "400 hp", torque: "480 Nm", topSpeed: "280 km/h", acceleration: "0-100 km/h in 3.7s", features: ["5-Cylinder Engine", "Distinctive Sound"], colors: ["Kyalami Green", "Turbo Blue"], description: "The fun-to-drive coupe with an iconic five-cylinder engine sound.", featured: false },
  { id: "85", name: "Jaguar XJR575", brand: "Jaguar", price: 15000000, image: "/src/assets/cars/jaguar-xjr575.jpg", bodyType: "Sedan", fuelType: "Petrol", year: 2024, mileage: "8 km/l", transmission: "Automatic", seating: 5, engineCapacity: "5000 cc", power: "575 hp", torque: "700 Nm", topSpeed: "300 km/h", acceleration: "0-100 km/h in 4.4s", features: ["Supercharged V8", "Long Wheelbase"], colors: ["Velocity Blue", "Satin Corris Grey"], description: "A luxurious and powerful executive sedan.", featured: false },
  { id: "86", name: "Lexus GS F", brand: "Lexus", price: 13000000, image: "/src/assets/cars/lexus-gsf.jpg", bodyType: "Sedan", fuelType: "Petrol", year: 2024, mileage: "10 km/l", transmission: "Automatic", seating: 5, engineCapacity: "4969 cc", power: "467 hp", torque: "530 Nm", topSpeed: "270 km/h", acceleration: "0-100 km/h in 4.6s", features: ["Naturally Aspirated V8", "TVD Differential"], colors: ["Ultra White", "Liquid Platinum"], description: "A high-performance luxury sedan with a naturally aspirated heart.", featured: false },
  { id: "87", name: "Porsche Macan Turbo", brand: "Porsche", price: 12000000, image: "/src/assets/cars/porsche-macan.jpg", bodyType: "SUV", fuelType: "Petrol", year: 2024, mileage: "10 km/l", transmission: "Automatic", seating: 5, engineCapacity: "2894 cc", power: "440 hp", torque: "550 Nm", topSpeed: "272 km/h", acceleration: "0-100 km/h in 4.3s", features: ["Compact SUV", "Sport Chrono Package"], colors: ["GTS Red", "Mamba Green Metallic"], description: "The sporty compact SUV, delivering Porsche handling in a smaller package.", featured: false },
  { id: "88", name: "Tesla Model Y Performance", brand: "Tesla", price: 7500000, image: "/src/assets/cars/tesla-modely.jpg", bodyType: "SUV", fuelType: "Electric", year: 2024, mileage: "514 km", transmission: "Automatic", seating: 7, engineCapacity: "N/A", power: "480 hp", torque: "660 Nm", topSpeed: "250 km/h", acceleration: "0-100 km/h in 3.7s", features: ["Max Storage", "Dual Motor AWD"], colors: ["Quicksilver", "Deep Blue Metallic"], description: "The fast-selling electric SUV with impressive range and performance.", featured: false },
  { id: "89", name: "Lamborghini Aventador SVJ", brand: "Lamborghini", price: 78000000, image: "/src/assets/cars/lamborghini-svj.jpg", bodyType: "Coupe", fuelType: "Petrol", year: 2024, mileage: "6 km/l", transmission: "Automatic", seating: 2, engineCapacity: "6498 cc", power: "770 hp", torque: "720 Nm", topSpeed: "350 km/h", acceleration: "0-100 km/h in 2.8s", features: ["Active Aero (ALA)", "Naturally Aspirated V12"], colors: ["Verde Alceo", "Viola Pasifae"], description: "The final, most extreme Aventador, focused on Nürburgring domination.", featured: true },
  { id: "90", name: "Ferrari F12tdf", brand: "Ferrari", price: 65000000, image: "/src/assets/cars/ferrari-f12tdf.jpg", bodyType: "Coupe", fuelType: "Petrol", year: 2024, mileage: "6 km/l", transmission: "Automatic", seating: 2, engineCapacity: "6262 cc", power: "780 hp", torque: "705 Nm", topSpeed: "340 km/h", acceleration: "0-100 km/h in 2.9s", features: ["Tour de France", "Limited Edition"], colors: ["Rosso Corsa", "Giallo Triplo Strato"], description: "A limited-series special V12 based on the F12 Berlinetta.", featured: true },
  { id: "91", name: "Aston Martin Vanquish S", brand: "Aston Martin", price: 35000000, image: "/src/assets/cars/aston-martin-vanquish.jpg", bodyType: "Coupe", fuelType: "Petrol", year: 2024, mileage: "8 km/l", transmission: "Automatic", seating: 4, engineCapacity: "5935 cc", power: "595 hp", torque: "630 Nm", topSpeed: "323 km/h", acceleration: "0-100 km/h in 3.5s", features: ["Naturally Aspirated V12", "Carbon Fibre Aero"], colors: ["Lightning Silver", "Scintilla Silver"], description: "The powerful final iteration of the Vanquish line.", featured: false },
  { id: "92", name: "Maserati MC20 Cielo", brand: "Maserati", price: 35000000, image: "/src/assets/cars/maserati-mc20-cielo.jpg", bodyType: "Convertible", fuelType: "Petrol", year: 2024, mileage: "8 km/l", transmission: "Automatic", seating: 2, engineCapacity: "3000 cc", power: "630 hp", torque: "730 Nm", topSpeed: "320 km/h", acceleration: "0-100 km/h in 3.0s", features: ["Retractable Glass Roof", "Nettuno V6"], colors: ["Acquamarina", "Bianco Audace"], description: "The convertible version of the MC20, with an innovative electrochromic glass roof.", featured: false },
  { id: "93", name: "Bentley Continental GT V8", brand: "Bentley", price: 38000000, image: "/src/assets/cars/bentley-cont-v8.jpg", bodyType: "Coupe", fuelType: "Petrol", year: 2024, mileage: "10 km/l", transmission: "Automatic", seating: 4, engineCapacity: "4000 cc", power: "550 hp", torque: "770 Nm", topSpeed: "318 km/h", acceleration: "0-100 km/h in 4.0s", features: ["V8 Efficiency", "Dynamic Ride"], colors: ["Jetstream II", "Dragon Red II"], description: "A sportier, lighter version of the Continental GT.", featured: false },
  { id: "94", name: "Rolls-Royce Black Badge Cullinan", brand: "Rolls-Royce", price: 79000000, image: "/src/assets/cars/rolls-royce-bb-cullinan.jpg", bodyType: "SUV", fuelType: "Petrol", year: 2024, mileage: "6 km/l", transmission: "Automatic", seating: 5, engineCapacity: "6750 cc", power: "600 hp", torque: "900 Nm", topSpeed: "250 km/h", acceleration: "0-100 km/h in 4.9s", features: ["Dark Chrome Trim", "Technical Carbon Fibre Interior"], colors: ["Black", "Diamond Black"], description: "The rebellious side of Cullinan, offering darker, bolder luxury.", featured: true },
  { id: "95", name: "McLaren Speedtail", brand: "McLaren", price: 200000000, image: "/src/assets/cars/mclaren-speedtail.jpg", bodyType: "Coupe", fuelType: "Hybrid", year: 2024, mileage: "15 km/l", transmission: "Automatic", seating: 3, engineCapacity: "4000 cc", power: "1070 hp", torque: "1150 Nm", topSpeed: "403 km/h", acceleration: "0-300 km/h in 12.8s", features: ["Hyper-GT", "3-Seater Layout", "403 km/h Top Speed"], colors: ["Gloss Black", "Electric Blue"], description: "The world's first Hyper-GT, the spiritual successor to the F1.", featured: true },
  { id: "96", name: "BMW M3 Touring", brand: "BMW", price: 17000000, image: "/src/assets/cars/bmw-m3-touring.jpg", bodyType: "Wagon", fuelType: "Petrol", year: 2024, mileage: "8 km/l", transmission: "Automatic", seating: 5, engineCapacity: "2993 cc", power: "510 hp", torque: "650 Nm", topSpeed: "280 km/h", acceleration: "0-100 km/h in 3.6s", features: ["First M3 Wagon", "M xDrive"], colors: ["Frozen Black", "M Portimao Blue"], description: "The perfect blend of M performance and family practicality.", featured: false },
  { id: "97", name: "Mercedes-AMG G 63 4x4²", brand: "Mercedes-Benz", price: 35000000, image: "/src/assets/cars/mercedes-g63-4x4.jpg", bodyType: "SUV", fuelType: "Petrol", year: 2024, mileage: "5 km/l", transmission: "Automatic", seating: 5, engineCapacity: "3982 cc", power: "585 hp", torque: "850 Nm", topSpeed: "210 km/h", acceleration: "0-100 km/h in 5.0s", features: ["Portal Axles", "Extreme Ground Clearance"], colors: ["G Manufaktur Green", "Black"], description: "An extreme off-road variant of the G-Class with portal axles.", featured: false },
  { id: "98", name: "Audi RS 5 Sportback", brand: "Audi", price: 13500000, image: "/src/assets/cars/audi-rs5.jpg", bodyType: "Sedan", fuelType: "Petrol", year: 2024, mileage: "10 km/l", transmission: "Automatic", seating: 5, engineCapacity: "2894 cc", power: "450 hp", torque: "600 Nm", topSpeed: "280 km/h", acceleration: "0-100 km/h in 3.9s", features: ["V6 Bi-Turbo", "Dynamic Ride Control"], colors: ["Sonoma Green", "Turbo Blue"], description: "High-performance sedan with coupe-like styling and Quattro AWD.", featured: false },
  { id: "99", name: "Jaguar F-Type Convertible", brand: "Jaguar", price: 15500000, image: "/src/assets/cars/jaguar-ftype-conv.jpg", bodyType: "Convertible", fuelType: "Petrol", year: 2024, mileage: "9 km/l", transmission: "Automatic", seating: 2, engineCapacity: "5000 cc", power: "575 hp", torque: "700 Nm", topSpeed: "300 km/h", acceleration: "0-100 km/h in 3.7s", features: ["Supercharged V8", "Soft-Top Roof"], colors: ["Caldera Red", "Ultra Blue"], description: "The exhilarating open-top version of the powerful F-Type R.", featured: false },
  { id: "100", name: "Lexus LFA", brand: "Lexus", price: 65000000, image: "/src/assets/cars/lexus-lfa.jpg", bodyType: "Coupe", fuelType: "Petrol", year: 2024, mileage: "7 km/l", transmission: "Manual", seating: 2, engineCapacity: "4805 cc", power: "560 hp", torque: "480 Nm", topSpeed: "325 km/h", acceleration: "0-100 km/h in 3.7s", features: ["V10 Engine", "Carbon Fiber Chassis", "Limited Production"], colors: ["Pearl White", "Matte Black"], description: "A legendary, limited-production Japanese supercar with an incredible V10 engine note.", featured: true }
];

export const brands = ["All", ...Array.from(new Set(cars.map(car => car.brand)))];
export const bodyTypes = ["All", ...Array.from(new Set(cars.map(car => car.bodyType)))];
export const fuelTypes = ["All", ...Array.from(new Set(cars.map(car => car.fuelType)))];
import * as React from "react";

const MOBILE_BREAKPOINT = 768;

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined);

  React.useEffect(() => {
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };

    // Use window.matchMedia for performance
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    
    // Initial check
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);

    // Add listener using modern API
    mql.addEventListener("change", onChange);

    return () => mql.removeEventListener("change", onChange);
  }, []);

  // Return a boolean, defaults to false until hydration if SSR is used
  return isMobile ?? false;
}
import * as React from "react";

import type { ToastActionElement, ToastProps } from "@/components/ui/toast";

const TOAST_LIMIT = 1;
const TOAST_REMOVE_DELAY = 1000000;

type ToasterToast = ToastProps & {
  id: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: ToastActionElement;
};

const actionTypes = {
  ADD_TOAST: "ADD_TOAST",
  UPDATE_TOAST: "UPDATE_TOAST",
  DISMISS_TOAST: "DISMISS_TOAST",
  REMOVE_TOAST: "REMOVE_TOAST",
} as const;

let count = 0;

function genId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER;
  return count.toString();
}

type ActionType = typeof actionTypes;

type Action =
  | {
      type: ActionType["ADD_TOAST"];
      toast: ToasterToast;
    }
  | {
      type: ActionType["UPDATE_TOAST"];
      toast: Partial<ToasterToast>;
    }
  | {
      type: ActionType["DISMISS_TOAST"];
      toastId?: ToasterToast["id"];
    }
  | {
      type: ActionType["REMOVE_TOAST"];
      toastId?: ToasterToast["id"];
    };

interface State {
  toasts: ToasterToast[];
}

const toastTimeouts = new Map<string, ReturnType<typeof setTimeout>>();

const addToRemoveQueue = (toastId: string) => {
  if (toastTimeouts.has(toastId)) {
    return;
  }

  const timeout = setTimeout(() => {
    toastTimeouts.delete(toastId);
    dispatch({
      type: "REMOVE_TOAST",
      toastId: toastId,
    });
  }, TOAST_REMOVE_DELAY);

  toastTimeouts.set(toastId, timeout);
};

export const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "ADD_TOAST":
      return {
        ...state,
        toasts: [action.toast, ...state.toasts].slice(0, TOAST_LIMIT),
      };

    case "UPDATE_TOAST":
      return {
        ...state,
        toasts: state.toasts.map((t) => (t.id === action.toast.id ? { ...t, ...action.toast } : t)),
      };

    case "DISMISS_TOAST": {
      const { toastId } = action;

      // ! Side effects ! - This could be extracted into a dismissToast() action,
      // but I'll keep it here for simplicity
      if (toastId) {
        addToRemoveQueue(toastId);
      } else {
        state.toasts.forEach((toast) => {
          addToRemoveQueue(toast.id);
        });
      }

      return {
        ...state,
        toasts: state.toasts.map((t) =>
          t.id === toastId || toastId === undefined
            ? {
                ...t,
                open: false,
              }
            : t,
        ),
      };
    }
    case "REMOVE_TOAST":
      if (action.toastId === undefined) {
        return {
          ...state,
          toasts: [],
        };
      }
      return {
        ...state,
        toasts: state.toasts.filter((t) => t.id !== action.toastId),
      };
  }
};

const listeners: Array<(state: State) => void> = [];

let memoryState: State = { toasts: [] };

function dispatch(action: Action) {
  memoryState = reducer(memoryState, action);
  listeners.forEach((listener) => {
    listener(memoryState);
  });
}

type Toast = Omit<ToasterToast, "id">;

function toast({ ...props }: Toast) {
  const id = genId();

  const update = (props: ToasterToast) =>
    dispatch({
      type: "UPDATE_TOAST",
      toast: { ...props, id },
    });
  const dismiss = () => dispatch({ type: "DISMISS_TOAST", toastId: id });

  dispatch({
    type: "ADD_TOAST",
    toast: {
      ...props,
      id,
      open: true,
      onOpenChange: (open) => {
        if (!open) dismiss();
      },
    },
  });

  return {
    id: id,
    dismiss,
    update,
  };
}

function useToast() {
  const [state, setState] = React.useState<State>(memoryState);

  React.useEffect(() => {
    listeners.push(setState);
    return () => {
      const index = listeners.indexOf(setState);
      if (index > -1) {
        listeners.splice(index, 1);
      }
    };
  }, [state]);

  return {
    ...state,
    toast,
    dismiss: (toastId?: string) => dispatch({ type: "DISMISS_TOAST", toastId }),
  };
}

export { useToast, toast };
// src/components/Layout/Header.tsx
import { cn } from "@/lib/utils";
import { Search, Heart } from "lucide-react";
import React from "react";

const Header = () => {
  return (
    <header className={cn(
      "sticky top-0 z-20 flex items-center justify-between",
      "w-full px-4 sm:px-8 py-4 bg-background glass backdrop-blur-md border-b border-border"
    )}>
      <div className="flex items-center gap-3">
        {/* Logo Area */}
        <div className="flex items-center justify-center h-7 w-7 rounded-md gradient-hero text-foreground font-extrabold text-lg">
          A
        </div>
        <h1 className="text-xl font-bold tracking-tight">AUTOYAAN</h1>
      </div>

      {/* Search Bar */}
      <div className="hidden md:flex flex-1 justify-center max-w-lg">
        <div className="relative w-full">
          <input
            type="search"
            placeholder="Search cars by model, brand, or feature..."
            className={cn(
              "w-full py-2.5 pl-10 pr-4",
              "bg-muted/30 border border-input rounded-lg",
              "text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-smooth"
            )}
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        </div>
      </div>

      {/* Nav Right (Heart Icon) */}
      <div className="flex items-center gap-4">
        <button className="text-muted-foreground hover:text-primary transition-smooth">
          <Heart className="h-5 w-5 fill-muted-foreground/30 hover:fill-primary transition-smooth" />
        </button>
        <button className="hidden sm:inline-block bg-primary text-primary-foreground py-2 px-4 rounded-lg font-semibold text-sm hover:bg-primary/90 transition-smooth">
          Sign In
        </button>
      </div>
    </header>
  );
};

export default Header;
// src/components/Layout/Hero.tsx
import { cn } from "@/lib/utils";
import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  const stats = [
    { value: "100+", label: "Premium Cars" }, // Updated count
    { value: "20+", label: "Top Brands" },    // Updated count
    { value: "24/7", label: "Support" },
  ];

  return (
    <section className="relative h-[600px] overflow-hidden">
      {/* Background Image and Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/cars/hero-bg.jpg"
          alt="Dream Machine Background"
          className="w-full h-full object-cover brightness-[0.4] saturate-[1.1]"
        />
        <div className={cn(
          "absolute inset-0",
          "bg-gradient-to-r from-background via-background/20 to-background/50"
        )}></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 h-full flex items-center px-4 sm:px-8 lg:px-16">
        <div className="max-w-xl text-left">
          <span className="inline-block py-1 px-3 mb-6 rounded-lg bg-card text-primary text-sm font-semibold border border-primary/20">
            ⚡ 2024 Collection
          </span>
          <h1 className="text-7xl font-extrabold mb-5 leading-tight shadow-intense text-chrome">
            Discover Your <br />
            Dream Machine
          </h1>
          <p className="text-lg text-muted-foreground mb-10">
            Experience automotive excellence. From electric powerhouses to classic sports cars, find your perfect ride in our curated collection.
          </p>
          <div className="flex gap-4">
            <Link
              to="/cars"
              className={cn(
                "py-3 px-8 rounded-lg font-semibold",
                "gradient-hero text-primary-foreground",
                "shadow-lg shadow-primary/50 hover-lift"
              )}
            >
              Explore Collection
            </Link>
            <Link
              to="/compare"
              className={cn(
                "py-3 px-8 rounded-lg font-semibold",
                "bg-secondary/40 text-foreground border border-secondary/50",
                "hover:bg-secondary/60 transition-smooth"
              )}
            >
              Compare Cars
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Bar (Bottom Left) */}
      <div className="absolute bottom-0 left-0 z-10 flex gap-12 px-16 pb-8">
        {stats.map((stat, index) => (
          <div key={index} className="text-left">
            <p className="text-4xl font-extrabold text-primary mb-1">
              {stat.value}
            </p>
            <p className="text-sm text-muted-foreground font-medium">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
// src/components/CarCard.tsx
import { cn } from "@/lib/utils";
import { Car } from "@/lib/cars";
import { Link } from "react-router-dom";
import { Fuel, Gauge, Zap } from "lucide-react";

interface CarCardProps {
  car: Car;
}

const CarCard: React.FC<CarCardProps> = ({ car }) => {
  // Simple price formatting (e.g., 12999000 -> ₹1.30 Cr)
  const formatPrice = (price: number) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(2)} Cr`;
    }
    return `₹${(price / 100000).toFixed(0)} Lakh`;
  };

  const isElectric = car.fuelType === "Electric";

  const statItems = [
    { value: car.power, label: "Power", icon: Zap },
    { value: car.acceleration.split('in ')[1] || car.acceleration, label: "0-100", icon: Gauge },
    { value: car.topSpeed, label: "Top Speed", icon: Fuel },
  ];

  return (
    <div className={cn(
      "p-4 rounded-2xl gradient-card shadow-card perspective-card",
      "hover-lift transition-bounce group border border-border"
    )}>
      {/* Image Container */}
      <Link to={`/car/${car.id}`} className="block">
        <div className="relative h-48 mb-4 rounded-xl overflow-hidden bg-muted/20">
          <img
            src={car.image}
            alt={car.name}
            className="w-full h-full object-cover transition-smooth group-hover:scale-[1.03]"
          />
          <span className={cn(
            "absolute top-3 right-3 py-1 px-3 text-xs font-medium rounded-full",
            isElectric ? "bg-primary/20 text-primary" : "bg-secondary/20 text-secondary"
          )}>
            {car.fuelType}
          </span>
        </div>
      </Link>

      {/* Details */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold tracking-tight">{car.name}</h3>
          <p className="text-sm text-muted-foreground">{car.brand} • {car.bodyType}</p>
        </div>
        <div className="text-right">
          <p className="text-lg font-bold text-accent">{formatPrice(car.price)}</p>
          <p className="text-xs text-muted-foreground mt-1">Starting</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3 border-y border-border py-3 mb-4">
        {statItems.map((item, index) => (
          <div key={index} className="flex flex-col items-center">
            <item.icon className="h-5 w-5 text-primary mb-1" />
            <span className="text-sm font-semibold">{item.value.split(' ')[0]}</span>
            <span className="text-xs text-muted-foreground">{item.label}</span>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <Link
          to={`/car/${car.id}`}
          className={cn(
            "flex-1 py-2 rounded-lg font-semibold text-center text-sm",
            "bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth"
          )}
        >
          View Details
        </Link>
        <button
          className={cn(
            "flex-1 py-2 rounded-lg font-semibold text-center text-sm",
            "bg-muted/30 text-foreground border border-muted/50 hover:bg-muted/50 transition-smooth"
          )}
        >
          Customize
        </button>
      </div>
    </div>
  );
};

export default CarCard;
// src/components/DetailSidebar.tsx
import { cn } from "@/lib/utils";
import { Car } from "@/lib/cars";
import { Zap, Gauge, Bolt, Clock, Users, Wrench } from "lucide-react";
import { Link } from "react-router-dom";
import React from "react";

interface DetailSidebarProps {
  car: Car;
}

const DetailSidebar: React.FC<DetailSidebarProps> = ({ car }) => {
  const formatPrice = (price: number) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(2)} Cr`;
    }
    return `₹${(price / 100000).toFixed(0)} Lakh`;
  };

  const specs = [
    { value: car.power, label: "Maximum Power", icon: Zap, isAccent: false },
    { value: car.acceleration.split('in ')[1] || car.acceleration, label: "0-100 km/h", icon: Clock, isAccent: true },
    { value: car.topSpeed, label: "Maximum Speed", icon: Gauge, isAccent: false },
    { value: car.torque, label: "Maximum Torque", icon: Wrench, isAccent: true },
    { value: car.fuelType, label: "Fuel Type", icon: Bolt, isAccent: false },
    { value: `${car.seating} Seater`, label: "Seating Capacity", icon: Users, isAccent: true },
  ];

  const summary = [
    { label: "Brand", value: car.brand },
    { label: "Model", value: car.name },
    { label: "Year", value: car.year.toString() },
    { label: "Body Type", value: car.bodyType },
    { label: "Transmission", value: car.transmission },
  ];

  const colorSwatches = [
    { name: car.colors[0] || 'White', bg: 'bg-white', text: 'text-black', isActive: true },
    { name: car.colors[1] || 'Black', bg: 'bg-black', text: 'text-white' },
    { name: car.colors[2] || 'Blue', bg: 'bg-blue-800', text: 'text-white' },
    { name: car.colors[3] || 'Red', bg: 'bg-red-800', text: 'text-white' },
  ];

  return (
    <div className={cn(
      "h-full w-full lg:w-[420px] p-6 lg:p-8",
      "bg-card text-foreground overflow-y-auto"
    )}>
      {/* Price and Test Drive */}
      <div className="pb-6 border-b border-border/50">
        <p className="text-sm text-muted-foreground">Starting Price</p>
        <h1 className="text-4xl font-extrabold my-2">{formatPrice(car.price)}</h1>
        <Link
          to="#"
          className={cn(
            "py-3 rounded-lg font-semibold text-center text-sm block mt-4",
            "gradient-hero text-primary-foreground shadow-lg shadow-accent/40 hover:opacity-90 transition-smooth"
          )}
        >
          Book Test Drive
        </Link>
      </div>

      {/* About Section */}
      <div className="py-6 border-b border-border/50">
        <h2 className="text-xl font-bold mb-3">About This Car</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {car.description}
        </p>
      </div>

      {/* Key Specifications */}
      <div className="py-6 border-b border-border/50">
        <h2 className="text-xl font-bold mb-4">Key Specifications</h2>
        <div className="grid grid-cols-2 gap-4">
          {specs.map((spec, index) => (
            <div key={index} className={cn(
              "p-3 rounded-lg flex items-center gap-3",
              "bg-muted/30 border border-muted/50"
            )}>
              <spec.icon className={cn("h-5 w-5", spec.isAccent ? "text-accent" : "text-primary")} />
              <div>
                <p className={cn(
                    "text-lg font-bold leading-tight",
                    spec.isAccent ? "text-accent" : "text-foreground"
                )}>
                    {spec.value.split(' ')[0]}
                    <span className="text-sm font-medium ml-1 text-foreground/80">{spec.value.split(' ')[1]}</span>
                </p>
                <p className="text-xs text-muted-foreground">{spec.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="py-6 border-b border-border/50">
        <h2 className="text-xl font-bold mb-3">Summary</h2>
        <div className="space-y-2">
          {summary.map((item, index) => (
            <div key={index} className="flex justify-between text-sm py-1 border-b border-dashed border-border/50 last:border-b-0">
              <span className="text-muted-foreground">{item.label}</span>
              <span className="font-medium text-foreground">{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Colors */}
      <div className="pt-6">
        <h2 className="text-xl font-bold mb-3">Available Colors</h2>
        <div className="grid grid-cols-2 gap-3">
          {colorSwatches.map((swatch, index) => (
            <div key={index} className={cn(
              "p-3 rounded-lg text-center text-sm font-medium cursor-pointer border-2",
              swatch.bg, swatch.text,
              swatch.isActive ? "border-accent shadow-glow" : "border-transparent"
            )}>
              {swatch.name}
            </div>
          ))}
        </div>
        
        <Link
          to="#"
          className={cn(
            "py-3 rounded-lg font-semibold text-center text-sm block mt-6",
            "gradient-hero text-primary-foreground hover:opacity-90 transition-smooth shadow-glow"
          )}
        >
          Schedule Test Drive
        </Link>
      </div>
    </div>
  );
};

export default DetailSidebar;
// src/pages/Index.tsx
import Header from "@/components/Layout/Header";
import Hero from "@/components/Layout/Hero";
import CarCard from "@/components/CarCard";
import { cars, brands, bodyTypes, fuelTypes, Car } from "@/lib/cars";
import { cn } from "@/lib/utils";
import React, { useState } from "react";
// NOTE: These components require implementation (or replacement with standard HTML select tags)
// They are commented out to avoid errors in an environment without Shadcn/UI setup.
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// Placeholder Select component for non-Shadcn environments
const PlaceholderSelect = ({ label, options, defaultValue }: { label: string, options: string[], defaultValue: string }) => (
  <div className="flex flex-col gap-2 min-w-[150px]">
    <label className="text-xs uppercase font-semibold text-muted-foreground">{label}</label>
    <select
      defaultValue={defaultValue}
      className="w-full py-2.5 px-4 bg-muted/30 border border-input rounded-lg text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-primary transition-smooth"
    >
      {options.map(option => (
        <option key={option} value={option}>{option}</option>
      ))}
    </select>
  </div>
);


const Index = () => {
  const [filteredCars] = useState<Car[]>(cars); // Displaying all 100 cars initially

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />

        {/* Filter Bar Section */}
        <section className="px-4 sm:px-8 lg:px-16 py-6 border-b border-border">
          <h2 className="text-lg font-bold mb-4 text-muted-foreground">Filters</h2>
          <div className="flex flex-wrap gap-4 items-end">
            
            <PlaceholderSelect label="Brand" options={brands} defaultValue="All" />
            <PlaceholderSelect label="Body Type" options={bodyTypes} defaultValue="All" />
            <PlaceholderSelect label="Fuel Type" options={fuelTypes} defaultValue="All" />
            
            {/* Placeholder Filters */}
            <PlaceholderSelect label="Min HP" options={["500+", "700+", "1000+"]} defaultValue="500+" />
            <PlaceholderSelect label="Price Range" options={["All", "Under ₹1Cr", "₹1Cr+"]} defaultValue="All" />

          </div>
        </section>


        {/* Car Grid Listing */}
        <section className="px-4 sm:px-8 lg:px-16 py-10">
          <h2 className="text-3xl font-bold mb-8">
            Available Cars 
            <span className="text-lg text-muted-foreground font-medium ml-3">
                ({filteredCars.length} listings)
            </span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredCars.map(car => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Index;
// src/pages/CarDetail.tsx
import Header from "@/components/Layout/Header";
import DetailSidebar from "@/components/DetailSidebar";
import { cars } from "@/lib/cars";
import { useParams, Navigate } from "react-router-dom";
import { cn } from "@/lib/utils";

const CarDetail = () => {
  const { id } = useParams<{ id: string }>();
  const car = cars.find(c => c.id === id);

  if (!car) {
    return <Navigate to="/404" />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className={cn(
        "flex flex-1 flex-col lg:flex-row",
        "bg-background"
      )}>
        {/* Main Content Area (Left/Top) */}
        <div className="flex-1 p-4 sm:p-8 lg:p-12 overflow-y-auto">
            
            <h1 className="text-5xl font-extrabold mb-4">{car.name}</h1>
            <p className="text-xl text-primary mb-12">{car.brand} • {car.bodyType}</p>

            {/* Large Hero Car Image */}
            <div className="h-[400px] w-full mb-10 rounded-2xl overflow-hidden shadow-intense">
                <img src={car.image} alt={car.name} className="w-full h-full object-cover"/>
            </div>
            
            <h2 className="text-3xl font-bold mb-6">Features & Highlights</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-muted-foreground list-disc list-inside">
                {car.features.map((feature, index) => (
                    <li key={index} className="text-sm">
                        <span className="text-foreground">{feature}</span>
                    </li>
                ))}
            </ul>
        </div>
        
        {/* Detail Sidebar Area (Right) */}
        <div className="w-full lg:w-[420px] flex-shrink-0 border-l border-border/50">
          <DetailSidebar car={car} />
        </div>
      </div>
    </div>
  );
};

export default CarDetail;
/// <reference types="vite/client" />
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import CarDetail from "./pages/CarDetail";
import NotFound from "./pages/NotFound";

// Placeholder components for Shadcn UI elements to make the code runnable
const Toaster = () => <div style={{position: 'fixed', bottom: 0, right: 0, padding: '10px', color: 'white', backgroundColor: 'transparent'}}></div>;
const Sonner = () => <div style={{position: 'fixed', bottom: 0, left: 0, padding: '10px', color: 'white', backgroundColor: 'transparent'}}></div>;


const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/car/:id" element={<CarDetail />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Definition of the design system. All colors, gradients, fonts, etc should be defined here. 
All colors MUST be HSL.
*/

@layer base {
  :root {
    /* Automotive-inspired color palette */
    --background: 0 0% 7%;
    --foreground: 0 0% 98%;

    --card: 0 0% 10%;
    --card-foreground: 0 0% 98%;

    --popover: 0 0% 10%;
    --popover-foreground: 0 0% 98%;

    /* Electric blue - main brand color */
    --primary: 217 91% 60%;
    --primary-foreground: 0 0% 100%;

    /* Metallic silver */
    --secondary: 220 9% 46%;
    --secondary-foreground: 0 0% 100%;

    /* Dark muted surfaces */
    --muted: 0 0% 15%;
    --muted-foreground: 0 0% 65%;

    /* Racing red accent */
    --accent: 0 84% 55%;
    --accent-foreground: 0 0% 100%;

    --destructive: 0 84% 55%;
    --destructive-foreground: 0 0% 100%;

    --border: 0 0% 20%;
    --input: 0 0% 15%;
    --ring: 217 91% 60%;

    --radius: 0.75rem;

    /* Custom automotive colors */
    --chrome: 0 0% 75%;
    --chrome-dark: 0 0% 35%;
    --racing-red: 0 84% 55%;
    --electric-blue: 217 91% 60%;
    --midnight: 0 0% 7%;
    --steel: 220 9% 46%;

    /* Gradients */
    --gradient-hero: linear-gradient(135deg, hsl(217 91% 60%), hsl(0 84% 55%));
    --gradient-card: linear-gradient(180deg, hsl(0 0% 10%), hsl(0 0% 8%));
    --gradient-shine: linear-gradient(90deg, transparent, hsla(0 0% 100% / 0.1), transparent);
    
    /* Shadows */
    --shadow-intense: 0 25px 50px -12px hsl(0 0% 0% / 0.8);
    --shadow-glow: 0 0 30px hsl(217 91% 60% / 0.3);
    --shadow-card: 0 10px 30px -5px hsl(0 0% 0% / 0.5);

    /* Transitions */
    --transition-smooth: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    --transition-bounce: all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  }
}

@layer base {
  * {
    @apply border-border;
  }

  body {
    @apply bg-background text-foreground;
    font-feature-settings: "liga" 1, "calt" 1;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  h1, h2, h3, h4, h5, h6 {
    @apply font-bold tracking-tight;
  }

  /* Custom scrollbar */
  ::-webkit-scrollbar {
    width: 10px;
  }

  ::-webkit-scrollbar-track {
    @apply bg-background;
  }

  ::-webkit-scrollbar-thumb {
    @apply bg-muted rounded-full;
  }

  ::-webkit-scrollbar-thumb:hover {
    @apply bg-primary;
  }
}

@layer utilities {
  .gradient-hero {
    background: var(--gradient-hero);
  }

  .gradient-card {
    background: var(--gradient-card);
  }

  .shadow-intense {
    box-shadow: var(--shadow-intense);
  }

  .shadow-glow {
    box-shadow: var(--shadow-glow);
  }

  .shadow-card {
    box-shadow: var(--shadow-card);
  }

  .transition-smooth {
    transition: var(--transition-smooth);
  }

  .glass {
    background: hsl(0 0% 10% / 0.5);
    backdrop-filter: blur(16px);
    border: 1px solid hsl(0 0% 100% / 0.1);
  }

  .text-chrome {
    background: linear-gradient(135deg, hsl(0 0% 95%), hsl(0 0% 65%));
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .hover-lift {
    @apply transition-smooth hover:scale-[1.03] hover:shadow-glow;
  }

  .perspective-card {
    transform-style: preserve-3d;
    perspective: 1000px;
  }
}