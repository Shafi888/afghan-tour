
    import React, {useEffect, useState} from 'react'

export default function Tours(){
  const [tours, setTours] = useState([])
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [stars, setStars] = useState('')

  const sampleTours = [
    {id:1, title:'Kabul City Highlights', price:50, stars:4, region:'Kabul', image:'/assets/kabul.jpg'},
    {id:2, title:'Band-e Amir Lakes', price:120, stars:5, region:'Bamyan', image:'/assets/bandeamir.jpg'},
    {id:3, title:'Herat Historic Tour', price:80, stars:4, region:'Herat', image:'/assets/herat.jpg'},
    {id:4, title:'Kandahar Cultural Walk', price:70, stars:3, region:'Kandahar', image:'/assets/kandahar.jpg'},
    {id:5, title:'Panjshir Valley Trek', price:150, stars:5, region:'Panjshir', image:'/assets/panjshir.jpg'}
  ]

  useEffect(()=>{ setTours(sampleTours) }, [])

  const applyFilters = () =>{
    let results = sampleTours
    if(minPrice) results = results.filter(t => t.price >= Number(minPrice))
    if(maxPrice) results = results.filter(t => t.price <= Number(maxPrice))
    if(stars) results = results.filter(t => t.stars === Number(stars))
    setTours(results)
  }

  return (
    <div>
      <h1>Tours</h1>
      <div style={{display:'flex', gap:8, marginBottom:12}}>
        <input placeholder="Min Price" value={minPrice} onChange={e=>setMinPrice(e.target.value)} />
        <input placeholder="Max Price" value={maxPrice} onChange={e=>setMaxPrice(e.target.value)} />
        <input placeholder="Stars" value={stars} onChange={e=>setStars(e.target.value)} />
        <button onClick={applyFilters}>Filter</button>
      </div>
      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(220px, 1fr))', gap:12}}>
        {tours.map(t=> (
          <div key={t.id} className="tour-card">
            <img src={t.image} alt={t.title} style={{width:'100%', height:140, objectFit:'cover', borderRadius:6}} />
            <h3>{t.title}</h3>
            <p>Price: ${t.price}</p>
            <p>Stars: {t.stars}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
