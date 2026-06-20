import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ExternalLink, Clock } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { PRODUCTS, CATEGORIES, formatPrice } from '@/config/kalosConfig.js';
function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const filteredProducts = selectedCategory === 'All' ? PRODUCTS : PRODUCTS.filter(product => product.category === selectedCategory);
  return <>
      <Helmet>
        <title>Shop - Kalos</title>
        <meta name="description" content="Jelajahi koleksi lengkap produk fashion Kalos. Temukan kemeja, kaos, outer, dan celana berkualitas premium dengan desain timeless." />
      </Helmet>

      <div className="min-h-screen bg-background flex flex-col">
        <Header />

        {/* Page Header */}
        <section className="bg-secondary py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6
          }}>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4" style={{
              fontFamily: 'Playfair Display, serif',
              textWrap: 'balance'
            }}>
                Our Products
              </h1>
              <p className="text-foreground/70 max-w-2xl mx-auto leading-relaxed">
                Premium Fashion with Enduring Style and Quality.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Category Filter */}
        <section className="py-8 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-3 justify-center">
              {CATEGORIES.map(category => <button key={category} onClick={() => setSelectedCategory(category)} className={`px-6 py-2 rounded-md font-medium transition-all duration-300 ${selectedCategory === category ? 'bg-primary text-primary-foreground' : 'bg-secondary text-foreground hover:bg-muted'}`}>
                  {category}
                </button>)}
            </div>
          </div>
        </section>

        {/* Products Grid or State Handlers */}
        <section className="py-12 flex-grow">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Conditional Coming Soon Message for Trousers Category */}
            {selectedCategory === 'Trousers' && <motion.div initial={{
            opacity: 0,
            y: 15
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.5
          }} className="max-w-2xl mx-auto text-center py-12 px-6 rounded-2xl border border-border bg-card shadow-sm mb-12">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary mb-4">
                  <Clock className="w-8 h-8 text-primary" strokeWidth={1.5} />
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-3" style={{
              fontFamily: 'Playfair Display, serif'
            }}>
                  Trousers Collection Coming Soon
                </h2>
                <p className="text-foreground/70 text-base leading-relaxed">
                  Our Trousers collection is currently in the making. Stay tuned for the latest updates — thoughtfully designed to complete your everyday style.
                </p>
              </motion.div>}

            {/* Always display the products grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredProducts.map((product, index) => <motion.div key={product.id} initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.5,
              delay: index * 0.05
            }} className="group bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full">
                  <div className="aspect-[4/5] overflow-hidden bg-muted relative">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    {product.comingSoon && <div className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-foreground flex items-center gap-1.5 shadow-sm">
                        <Clock size={12} className="text-primary" />
                        Segera Hadir
                      </div>}
                  </div>
                  <div className="p-5 flex flex-col flex-grow">
                    <div className="mb-4 flex-grow">
                      <span className="text-xs font-medium uppercase tracking-wider text-primary/70">
                        {product.category}
                      </span>
                      <h3 className="font-semibold text-foreground mt-1 mb-2">{product.name}</h3>
                      <p className="text-primary font-bold text-lg">{formatPrice(product.price)}</p>
                    </div>
                    
                    <div className="mt-auto">
                      {product.comingSoon ? <button disabled className="flex items-center justify-center gap-2 w-full bg-muted text-muted-foreground px-4 py-3 rounded-md font-semibold cursor-not-allowed opacity-80">
                          <Clock size={16} />
                          Coming Soon
                        </button> : <a href={product.tokopediaLink} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full bg-primary text-primary-foreground px-4 py-3 rounded-md font-semibold hover:bg-primary/90 transition-all duration-300 active:scale-[0.98]">
                          Buy Now
                          <ExternalLink size={16} />
                        </a>}
                    </div>
                  </div>
                </motion.div>)}
            </div>

            {filteredProducts.length === 0 && <div className="text-center py-20">
                <p className="text-foreground/60 text-lg">Coming Soon</p>
              </div>}
          </div>
        </section>

        <Footer />
      </div>
    </>;
}
export default ShopPage;