import robert from '../assets/robert.png'
import allen from '../assets/allen.png'

export const categories = ['Carpenter', 'Plumber', 'Electrician', 'Snow Removal', 'Painter']

const week = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']
const hours = week.map((day) => ({ day, time: '09:00 AM - 06:00 PM' }))

export const contractors = [
  { id: 1, name: 'Robert Fox',   photo: robert, verified: true,  location: 'Brooklyn , USA', tags: ['Home decor', 'Plumber'], extra: 2, rate: 15,   rating: 4.8, online: true,  role: 'Interior Specialist', years: 4, category: 'Plumber' },
  { id: 2, name: 'Robert Fox',   photo: robert, verified: true,  location: 'Brooklyn , USA', tags: ['Home decor', 'Plumber'], extra: 2, rate: null, rating: 4.8, online: false, role: 'Interior Specialist', years: 4, category: 'Plumber' },
  { id: 3, name: 'Allen Donald', photo: allen, verified: true,  location: 'Brooklyn , USA', tags: ['Home decor', 'Plumber'], extra: 2, rate: 15,   rating: 4.8, online: true,  role: 'Interior Specialist', years: 4, category: 'Painter' },
  { id: 4, name: 'Allen Donald', photo: allen, verified: true,  location: 'Brooklyn , USA', tags: ['Home decor', 'Plumber'], extra: 2, rate: 15,   rating: 4.8, online: true,  role: 'Interior Specialist', years: 4, category: 'Painter' },
  { id: 5, name: 'Robert Fox',   photo: robert, verified: false, location: 'Brooklyn , USA', tags: ['Home decor', 'Plumber'], extra: 2, rate: null, rating: 4.8, online: false, role: 'Interior Specialist', years: 4, category: 'Carpenter' },
  { id: 6, name: 'Allen Donald', photo: allen, verified: true,  location: 'Brooklyn , USA', tags: ['Home decor', 'Plumber'], extra: 2, rate: 15,   rating: 4.8, online: true,  role: 'Interior Specialist', years: 4, category: 'Electrician' },
  { id: 7, name: 'Robert Fox',   photo: robert, verified: false, location: 'Brooklyn , USA', tags: ['Home decor', 'Plumber'], extra: 2, rate: null, rating: 4.8, online: false, role: 'Interior Specialist', years: 4, category: 'Snow Removal' },
  { id: 8, name: 'Robert Fox',   photo: robert, verified: false, location: 'Brooklyn , USA', tags: ['Home decor', 'Plumber'], extra: 2, rate: null, rating: 4.8, online: false, role: 'Interior Specialist', years: 4, category: 'Carpenter' },
].map((c) => ({
  ...c,
  about: "Hi, I'm " + c.name + ", A Home Services Specialist With A Passion For Making Homes Run Smoothly. With Years Of Experience Under My Belt, I Take Pride In Helping Homeowners With Everything From Plumbing And Electrical Repairs To Carpentry And Appliance Installations. Whether It's Fixing A Leaky Faucet, Assembling Furniture, Or Installing A New Appliance, I'm Committed To Delivering Quality Work With Attention To Detail And A Focus On Your Needs.",
  availability: hours,
}))