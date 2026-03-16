'use client'
import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { produits } from '@/data/produits'
import Button from '@/components/ui/button'
import Input from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'

export default function CataloguePage() {
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim()
    if (!q) return produits
    return produits.filter(p => p.name.toLowerCase().includes(q) || p.categorie.toLowerCase().includes(q))
  }, [search])

  return (
    <div className="container-center py-10 space-y-6">
      <div className="text-center space-y-1">
        <h1 className="text-3xl font-bold">Catalogue Produits</h1>
        <p className="subtitle">Les créas de Sabine – Collections parfumées</p>
      </div>

      <div className="max-w-md mx-auto">
        <Input
          placeholder="Rechercher un produit ou une catégorie..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
          >
            <Card>
              <img src={item.image} alt={item.name} className="w-full h-48 object-cover" />
              <CardContent>
                <h2 className="text-lg font-semibold">{item.name}</h2>
                <p className="text-sm subtitle line-clamp-3">{item.description}</p>
                <div className="text-xs subtitle pt-2 space-y-1">
                  <p><strong>Catégorie :</strong> {item.categorie}</p>
                  <p><strong>Parfums :</strong> {item.parfums}</p>
                  <p><strong>Couleurs :</strong> {item.couleurs}</p>
                </div>
                <div className="pt-3">
                  <Button className="w-full">Voir plus</Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
