function recommendPlace() {
  const places = [
    "Visit Darjeeling for beautiful hills and tea gardens!",
    "Puri is perfect for spiritual peace and sea breeze!",
    "Digha is a calm and refreshing beach retreat!",
    "Andaman is a tropical paradise for beach and adventure lovers!",
    "Experience the spiritual beauty of Varanasi and the Ganga Aarti!",
     "Kashmir is a dreamland — Dal Lake, snow, and endless beauty!"
  ];
  const random = Math.floor(Math.random() * places.length);
  alert(places[random]);
}
