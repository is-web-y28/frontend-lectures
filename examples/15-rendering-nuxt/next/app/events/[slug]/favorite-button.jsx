'use client'
import { useState } from 'react'

export default function FavoriteButton() {
  const [favorite, setFavorite] = useState(false)
  return <button type="button" aria-pressed={favorite} onClick={() => setFavorite(!favorite)}>
    {favorite ? 'В избранном' : 'В избранное'}
  </button>
}
