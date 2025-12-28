const destinations = [
  {
    id: 1,
    name: "Mountain Escape",
    location: "Himalayas",
    price: 3500,
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  },
  {
    id: 2,
    name: "Forest Camping",
    location: "Western Ghats",
    price: 2800,
    image: "https://images.unsplash.com/photo-1500534314209-a26db0f5b4a4",
  },
  {
    id: 3,
    name: "Beach Relax",
    location: "Goa",
    price: 4200,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  },
];

export const fetchDestinations = () =>
  new Promise((resolve) => {
    setTimeout(() => resolve(destinations), 1000); // fake API delay
  });
