export const IMG = n => `${import.meta.env.BASE_URL}images/${n}.jpg`;

export const products = [
  {
    id: 1,
    name: 'The Sculpted Blazer',
    cat: 'Tailored Essentials',
    price: 12900,
    img: 'blazer',
    desc: 'A refined silhouette designed to bring quiet structure to everyday dressing.'
  },
  {
    id: 2,
    name: 'The Silhouette Dress',
    cat: 'Evening Collection',
    price: 15500,
    img: 'black-dress',
    desc: 'An effortless expression of modern elegance, shaped to make simplicity unforgettable.'
  },
  {
    id: 3,
    name: 'The Everyday Knit',
    cat: 'Essential Layers',
    price: 8400,
    img: 'knitwear',
    desc: 'A softer approach to everyday luxury, defined by timeless texture and comfort.'
  },
  {
    id: 4,
    name: 'The Soft Structure Bag',
    cat: 'Accessories',
    price: 11200,
    img: 'handbag',
    desc: 'Minimal form, considered function, and a silhouette designed to last.'
  }
];

export const fmt = n => '₹' + n.toLocaleString('en-IN');