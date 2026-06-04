export interface Location {
  id: string;
  name: string;
  shortName: string;
  address: string;
  addressLine2: string;
  phone: string;
  phoneFormatted: string;
  email: string;
  mapEmbedUrl: string;
  directionsUrl: string;
  orderUrl: string;
  lat: number;
  lng: number;
  hours: { day: string; hours: string }[];
  image: string;
  comingSoon?: boolean;
}

export const locations: Location[] = [
  {
    id: 'myer-centre',
    name: 'Pressed. Myer Centre',
    shortName: 'Myer Centre',
    address: 'Myer Centre, Rundle Mall, UG Level',
    addressLine2: 'Adelaide SA 5000',
    phone: '+61882231456',
    phoneFormatted: '(08) 8223 1456',
    email: 'myercentre@pressed.com.au',
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3271.35977338129!2d138.5980757758029!3d-34.922512972841616!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ab0ced5d837059b%3A0xc8ed4a819978d1dd!2sMyer%20Centre%20Adelaide!5e0!3m2!1sen!2sau!4v1780244128360!5m2!1sen!2sau',
    directionsUrl: 'https://maps.google.com/?q=Myer+Centre+Rundle+Mall+Adelaide+SA+5000',
    orderUrl: 'https://pressed-myer-centre.square.site',
    lat: -34.9229,
    lng: 138.6027,
    image: 'https://d64gsuwffb70l.cloudfront.net/699da0d3c1cface47b7cb493_1773395015741_f4c864c1.png',
    hours: [
      { day: 'Monday', hours: '8:00am – 5:30pm' },
      { day: 'Tuesday', hours: '8:00am – 5:30pm' },
      { day: 'Wednesday', hours: '8:00am – 5:30pm' },
      { day: 'Thursday', hours: '8:00am – 7:00pm' },
      { day: 'Friday', hours: '8:00am – 7:00pm' },
      { day: 'Saturday', hours: '8:00am – 5:00pm' },
      { day: 'Sunday', hours: '10:00am – 4:00pm' },
    ],
  },
  {
    id: 'tea-tree-plaza',
    name: 'Pressed. Tea Tree Plaza',
    shortName: 'Tea Tree Plaza',
    address: 'Tea Tree Plaza Westfield, 1020 North East Road',
    addressLine2: 'Modbury SA 5092',
    phone: '+61882631789',
    phoneFormatted: '(08) 8263 1789',
    email: 'teatreeplaza@pressed.com.au',
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3274.9939285411415!2d138.68959407579888!3d-34.83124517287351!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ab0b5aedcfe3ef1%3A0x17b4c91c71530ea6!2sWestfield%20Tea%20Tree%20Plaza!5e0!3m2!1sen!2sau!4v1780244178048!5m2!1sen!2sau',
    directionsUrl: 'https://maps.google.com/?q=Tea+Tree+Plaza+Westfield+1020+North+East+Road+Modbury+SA+5092',
    orderUrl: 'https://pressed-tea-tree-plaza.square.site',
    lat: -34.8329,
    lng: 138.6830,
    image: 'https://d64gsuwffb70l.cloudfront.net/699da0d3c1cface47b7cb493_1773394968667_44dcbed2.jpg',
    hours: [
      { day: 'Monday', hours: '9:00am – 5:30pm' },
      { day: 'Tuesday', hours: '9:00am – 5:30pm' },
      { day: 'Wednesday', hours: '9:00am – 5:30pm' },
      { day: 'Thursday', hours: '9:00am – 9:00pm' },
      { day: 'Friday', hours: '9:00am – 9:00pm' },
      { day: 'Saturday', hours: '9:00am – 5:00pm' },
      { day: 'Sunday', hours: '10:00am – 4:00pm' },
    ],
    comingSoon: true,
  },
];

// Combined map showing both locations
export const combinedMapUrl =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3271.35977338129!2d138.5980757758029!3d-34.922512972841616!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ab0ced5d837059b%3A0xc8ed4a819978d1dd!2sMyer%20Centre%20Adelaide!5e0!3m2!1sen!2sau!4v1780244128360!5m2!1sen!2sau';

export const getLocationById = (id: string): Location | undefined =>
  locations.find(l => l.id === id);