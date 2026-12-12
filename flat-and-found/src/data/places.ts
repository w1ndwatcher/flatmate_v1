export type City = { name: string; areas: string[] };
export type State = { name: string; cities: City[] };

const towns = (...names: string[]): City[] => names.map((name) => ({ name, areas: [] }));
const metro = (name: string, ...areas: string[]): City => ({
  name,
  areas: [...areas, 'Other area'],
});

/** Every state and union territory. Metros also list their main areas. */
export const STATES: State[] = [
  { name: 'Andaman and Nicobar Islands', cities: towns('Port Blair') },
  { name: 'Andhra Pradesh', cities: towns('Visakhapatnam', 'Vijayawada', 'Guntur', 'Tirupati') },
  { name: 'Arunachal Pradesh', cities: towns('Itanagar') },
  { name: 'Assam', cities: towns('Guwahati', 'Dibrugarh', 'Silchar') },
  { name: 'Bihar', cities: towns('Patna', 'Gaya', 'Muzaffarpur') },
  { name: 'Chandigarh', cities: towns('Chandigarh') },
  { name: 'Chhattisgarh', cities: towns('Raipur', 'Bhilai', 'Bilaspur') },
  { name: 'Dadra and Nagar Haveli and Daman and Diu', cities: towns('Daman', 'Silvassa') },
  {
    name: 'Delhi',
    cities: [
      metro('Delhi', 'Saket', 'Lajpat Nagar', 'Hauz Khas', 'Dwarka', 'Rohini', 'Karol Bagh', 'Mukherjee Nagar', 'Vasant Kunj'),
    ],
  },
  { name: 'Goa', cities: towns('Panaji', 'Margao', 'Vasco da Gama') },
  {
    name: 'Gujarat',
    cities: [
      metro('Ahmedabad', 'Satellite', 'Navrangpura', 'Bopal', 'Prahlad Nagar', 'Maninagar', 'Vastrapur'),
      ...towns('Surat', 'Vadodara', 'Rajkot', 'Gandhinagar'),
    ],
  },
  {
    name: 'Haryana',
    cities: [
      metro('Gurugram', 'DLF Phase 1-3', 'Sohna Road', 'Sector 56', 'Golf Course Road', 'Cyber City', 'Udyog Vihar'),
      ...towns('Faridabad', 'Panipat', 'Ambala'),
    ],
  },
  { name: 'Himachal Pradesh', cities: towns('Shimla', 'Dharamshala', 'Solan') },
  { name: 'Jammu and Kashmir', cities: towns('Srinagar', 'Jammu') },
  { name: 'Jharkhand', cities: towns('Ranchi', 'Jamshedpur', 'Dhanbad') },
  {
    name: 'Karnataka',
    cities: [
      metro('Bengaluru', 'Koramangala', 'Indiranagar', 'HSR Layout', 'Whitefield', 'Electronic City', 'Marathahalli', 'BTM Layout', 'Jayanagar', 'Hebbal'),
      ...towns('Mysuru', 'Mangaluru', 'Hubballi'),
    ],
  },
  { name: 'Kerala', cities: towns('Kochi', 'Thiruvananthapuram', 'Kozhikode', 'Thrissur') },
  { name: 'Ladakh', cities: towns('Leh', 'Kargil') },
  { name: 'Lakshadweep', cities: towns('Kavaratti') },
  { name: 'Madhya Pradesh', cities: towns('Indore', 'Bhopal', 'Gwalior', 'Jabalpur') },
  {
    name: 'Maharashtra',
    cities: [
      metro('Mumbai', 'Andheri', 'Bandra', 'Powai', 'Goregaon', 'Malad', 'Dadar', 'Borivali', 'Thane', 'Navi Mumbai'),
      metro('Pune', 'Hinjewadi', 'Kothrud', 'Viman Nagar', 'Kharadi', 'Baner', 'Wakad', 'Koregaon Park', 'Hadapsar'),
      ...towns('Nagpur', 'Nashik', 'Aurangabad'),
    ],
  },
  { name: 'Manipur', cities: towns('Imphal') },
  { name: 'Meghalaya', cities: towns('Shillong') },
  { name: 'Mizoram', cities: towns('Aizawl') },
  { name: 'Nagaland', cities: towns('Kohima', 'Dimapur') },
  { name: 'Odisha', cities: towns('Bhubaneswar', 'Cuttack', 'Rourkela') },
  { name: 'Puducherry', cities: towns('Puducherry') },
  { name: 'Punjab', cities: towns('Ludhiana', 'Amritsar', 'Jalandhar', 'Mohali') },
  { name: 'Rajasthan', cities: towns('Jaipur', 'Jodhpur', 'Udaipur', 'Kota') },
  { name: 'Sikkim', cities: towns('Gangtok') },
  {
    name: 'Tamil Nadu',
    cities: [
      metro('Chennai', 'Adyar', 'Anna Nagar', 'T. Nagar', 'Velachery', 'OMR', 'Porur', 'Mylapore', 'Tambaram'),
      ...towns('Coimbatore', 'Madurai', 'Tiruchirappalli'),
    ],
  },
  {
    name: 'Telangana',
    cities: [
      metro('Hyderabad', 'Gachibowli', 'Madhapur', 'Kondapur', 'Kukatpally', 'Banjara Hills', 'Ameerpet', 'Manikonda', 'Secunderabad'),
      ...towns('Warangal'),
    ],
  },
  { name: 'Tripura', cities: towns('Agartala') },
  {
    name: 'Uttar Pradesh',
    cities: [
      metro('Noida', 'Sector 18', 'Sector 62', 'Sector 76', 'Sector 137', 'Greater Noida', 'Indirapuram'),
      ...towns('Lucknow', 'Kanpur', 'Varanasi', 'Agra', 'Prayagraj'),
    ],
  },
  { name: 'Uttarakhand', cities: towns('Dehradun', 'Haridwar', 'Haldwani') },
  {
    name: 'West Bengal',
    cities: [
      metro('Kolkata', 'Salt Lake', 'New Town', 'Park Street', 'Ballygunge', 'Jadavpur', 'Howrah', 'Dum Dum'),
      ...towns('Siliguri', 'Durgapur'),
    ],
  },
];
