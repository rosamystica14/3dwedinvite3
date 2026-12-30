// Replace every [PLACEHOLDER]. Date: YYYY-MM-DD. Time: 24-hour HH:MM (India time).
export default {
  brideName:'Meera', groomName:'Arjun',
  weddingDate:'2027-01-22', weddingTime:'09:00',
  brideParents:'Mr. Raghavan & Mrs. Lakshmi', groomParents:'Mr. Suresh & Mrs. Anitha',
  venue:'ITC Grand Chola', address:'63 Mount Road, Guindy, Chennai 600032', mapsUrl:'https://www.google.com/maps/dir/?api=1&destination=ITC+Grand+Chola%2C+63+Mount+Road%2C+Guindy%2C+Chennai+600032',
  receptionDate:'2027-01-22', receptionTime:'19:00',
  receptionVenue:'ITC Grand Chola', receptionAddress:'63 Mount Road, Guindy, Chennai 600032', receptionMapsUrl:'https://www.google.com/maps/dir/?api=1&destination=ITC+Grand+Chola%2C+63+Mount+Road%2C+Guindy%2C+Chennai+600032',
  invitationMessage:'we cordially invite you to the wedding of', dearGuestMessage:'Your presence and blessings will make our celebration even more special.', thankYouMessage:'for being a part of our journey',
  photos:[1,2,3,4].map(n=>`gallery-photos/photo-${n}.jpg`),
  music:'audio/wedding.mp3'
};
