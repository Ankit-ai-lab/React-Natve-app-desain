import sushi from './assets/sushi.jpg'
import curry from './assets/curry.jpg'
import lasagna from './assets/lasagna.jpg'
import cupcake from './assets/cupcake.jpg'
import pizza from './assets/pizza.jpg'
import shake from './assets/shake.jpg'
import burger from './assets/burger.jpg'

const description =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.'

const food = (name, price, image) => ({ name, price, image, description })

export const foods = {
  pizza: food('Pepperoni Pizza', 14, pizza),
  sushi: food('Salmon Sushi Roll', 103, sushi),
  curry: food('Butter Chicken', 50, curry),
  lasagna: food('Veggie Lasagna', 12.99, lasagna),
  cupcake: food('Berry Cupcake', 8.2, cupcake),
  shake: food('Strawberry Shake', 20, shake),
  burger: food('Chicken Burger', 20, burger),
}

export const bestSellers = ['sushi', 'curry', 'lasagna', 'cupcake']

export const banners = [
  { id: 'pizza', text: 'Experience our delicious new dish', offer: '30% OFF' },
  { id: 'shake', text: 'Cool down with our fresh shakes', offer: '20% OFF' },
  { id: 'burger', text: 'Juicy burgers made to order', offer: '10% OFF' },
]

export const initialOrders = [
  { id: 'shake', date: '29 Nov, 01:20 pm', items: 2 },
  { id: 'burger', date: '17 Oct, 01:20 pm', items: 1 },
]

export const portions = [
  { label: 'Personal (4 Slides)', extra: 0 },
  { label: 'Medium (8 Slides)', extra: 3 },
  { label: 'Familiar (10 Slides)', extra: 6 },
  { label: 'Jumbo (12 Slides)', extra: 10 },
]

// Thumbnail tags use $ (as in the design); prices elsewhere use ₹.
export const formatPrice = (n) => `₹${n.toFixed(2)}`
