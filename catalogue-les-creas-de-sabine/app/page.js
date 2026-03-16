import { motion } from 'framer-motion'
import Link from 'next/link'
import Button from '@/components/ui/button'

export default function Page() {
  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center p-6 bg-cover bg-center" 
         style={{ backgroundImage: "url('/entete catalogue 2.png')" }}>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-xl text-center max-w-lg"
      >
        <h1 className="text-3xl font-bold mb-4">Bienvenue dans le catalogue</h1>
        <p className="subtitle mb-6">
          Découvrez toutes les créations parfumées « Les créas de Sabine ».
        </p>

        <motion.div
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.96 }}
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Link href="/catalogue"> 
            <Button className="text-lg px-6 py-4 w-full shadow-md">Entrer dans le catalogue</Button>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  )
}
