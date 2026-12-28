import type { Room } from "@/types/hotel";

export const rooms: Room[] = [
  {
    id: "standard",
    name: "Standard Room",
    description:
      "A comfortable and welcoming space for a relaxing stay.",
    price: 2500,
    capacity: 2,
    bedType: "Double Bed",
    image: "/images/rooms/deluxe-room.jpg",
    amenities: ["Free Wi-Fi", "Attached Bathroom", "Television"],
  },
  {
    id: "deluxe",
    name: "Deluxe Room",
    description:
      "A spacious room designed to offer extra comfort during your stay.",
    price: 3500,
    capacity: 2,
    bedType: "Queen Bed",
    image: "/images/rooms/premium-room.jpg",
    amenities: ["Free Wi-Fi", "Air Conditioning", "Television"],
  },
  {
    id: "family",
    name: "Family Room",
    description:
      "A convenient and comfortable option for families travelling together.",
    price: 5000,
    capacity: 4,
    bedType: "Two Double Beds",
    image: "/images/rooms/luxury-suite.jpg",
    amenities: ["Free Wi-Fi", "Air Conditioning", "Attached Bathroom"],
  },
];