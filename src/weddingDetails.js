// Wedding details copied from the invitation you supplied.
// Add your WhatsApp number and music file only if you want those optional features enabled.
const publicAsset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

const weddingDetails = {
  bride: "Aiswarya",
  groom: "Ashwin",
  dateLabel: "Sunday, 24 January 2027 · India time",
  dateISO: "2027-01-24T08:50:00+05:30",
  whatsappNumber: "", // Example: 919876543210 (digits only); leave blank to hide RSVP button.
  musicFile: publicAsset("music/wedding-music.mp3"),
  events: [
    {
      id: "thalikettu",
      title: "Thalikettu",
      time: "08:50 AM to 09:30 AM",
      timeline: "08:50 – 09:30 AM · Thalikettu",
      venue: "Pallissery Bagavathy Temple",
      address: "Urakam, Thrissur",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=10.4268419%2C76.2226618&query_place_id=ChIJNeTO5CDxpzsRXiW6J32LOcQ",
      calendarUrl: "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Ashwin+%26+Aiswarya+Thalikettu&dates=20270124T032000Z%2F20270124T040000Z&location=Pallissery+Bagavathy+Temple%2C+Urakam%2C+Thrissur",
      qr: publicAsset("images/original-7.png")
    },
    {
      id: "wedding",
      title: "The wedding",
      time: "10:00 AM to 01:00 PM",
      timeline: "10:00 AM – 01:00 PM · Wedding",
      venue: "Laxmi Auditorium",
      address: "Urakam, Thrissur, Kerala 680562",
      mapsUrl: "https://maps.app.goo.gl/9gqaQxRH5n8PAkxe7?g_st=ac",
      calendarUrl: "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Ashwin+%26+Aiswarya+Wedding&dates=20270124T043000Z%2F20270124T073000Z&location=Laxmi+Auditorium%2C+Urakam%2C+Thrissur",
      qr: publicAsset("images/original-8.png")
    },
    {
      id: "reception",
      title: "Wedding Reception",
      time: "05:00 PM to 08:00 PM",
      timeline: "05:00 – 08:00 PM · Reception",
      venue: "MP Hall",
      address: "Koduvayur, Palakkad",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=10.6881072%2C76.6560028&query_place_id=ChIJr4ABrLMSqDsRKkwxEV0WBew",
      calendarUrl: "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Ashwin+%26+Aiswarya+Wedding+Reception&dates=20270124T113000Z%2F20270124T143000Z&location=MP+Hall%2C+Koduvayur%2C+Palakkad",
      qr: publicAsset("images/original-10.png")
    }
  ],
  people: [
    {
      name: "Ashwin",
      photo: publicAsset("images/original-5.png"),
      description: "Son of Mr. Murukan & Mrs. Rejani Murukan",
      address: "Aashirvad House, Chaithanya Nagar, Ethanur, Palakkad"
    },
    {
      name: "Aiswarya",
      photo: publicAsset("images/original-6.png"),
      description: "Daughter of Late Mr. Jeevanandan & Mrs. Sandhya Jeevanandan",
      address: "Pulipparambil House, Arattupuzha, Pallissery, Thrissur"
    }
  ]
};

export default weddingDetails;
