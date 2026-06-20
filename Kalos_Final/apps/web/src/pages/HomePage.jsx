import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Heart, Shield } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { PRODUCTS, formatPrice } from '@/config/kalosConfig.js';
function HomePage() {
  const newArrivals = PRODUCTS.slice(0, 6);
  return <>
      <Helmet>
        <title>Kalos - Fashion berkualitas dengan desain timeless</title>
        <meta name="description" content="Temukan koleksi fashion premium Kalos dengan desain timeless dan material berkualitas tinggi untuk gaya hidup modern Anda." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img src="https://horizons-cdn.hostinger.com/db098532-979e-4a81-9607-8b632dd9abb1/gemini_generated_image_b8and5b8and5b8an-Q6uFX.png" alt="Kalos fashion collection showcase" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-background/30"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <motion.div initial={{
            opacity: 0,
            y: 30
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.8
          }} className="max-w-2xl">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-6" style={{
              fontFamily: 'Playfair Display, serif',
              letterSpacing: '-0.02em',
              textWrap: 'balance'
            }}>
                Style Without Expiry
              </h1>
              <p className="text-lg md:text-xl text-foreground/80 leading-relaxed mb-8 max-w-prose">
                Premium fashion, thoughtfully designed with quality that stands the test of time.
              </p>
              <Link to="/shop" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-md font-semibold hover:bg-primary/90 transition-all duration-300 active:scale-[0.98]">
                See Our Collection
                <ArrowRight size={20} />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* New Arrivals Section */}
        <section className="py-20 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6
          }} className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" style={{
              fontFamily: 'Playfair Display, serif',
              textWrap: 'balance'
            }}>
                Brand New Collection
              </h2>
              <p className="text-foreground/70 max-w-2xl mx-auto leading-relaxed">
                Premium Products with Modern Design and Superior Quality
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {newArrivals.map((product, index) => <motion.div key={product.id} initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.5,
              delay: index * 0.1
            }}>
                  <Link to="/shop" className="group block bg-background rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <div className="aspect-[4/5] overflow-hidden bg-muted">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-foreground mb-2">{product.name}</h3>
                      <p className="text-primary font-bold">{formatPrice(product.price)}</p>
                    </div>
                  </Link>
                </motion.div>)}
            </div>

            <div className="text-center mt-12">
              <Link to="/shop" className="inline-flex items-center gap-2 text-primary font-semibold hover:underline transition-all duration-300">
                See Our Collection
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{
              opacity: 0,
              x: -30
            }} whileInView={{
              opacity: 1,
              x: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.6
            }}>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" style={{
                fontFamily: 'Playfair Display, serif',
                textWrap: 'balance'
              }}>
                  Kalos
                </h2>
                <p className="text-foreground/80 leading-relaxed mb-6">
                  Kalos was born from a simple vision: to create premium fashion that never goes out of style. Founded by a group of students from Universitas Padjadjaran, we believe clothing is more than just appearance — it's about the comfort and confidence you feel every time you wear it.
                </p>
                <p className="text-foreground/80 leading-relaxed">
                  Every Kalos piece is made with meticulous attention to detail, using only the finest selected materials. We're committed to creating collections that don't just follow trends, but stand the test of time — built to last, designed to endure.
                </p>
              </motion.div>

              <motion.div initial={{
              opacity: 0,
              x: 30
            }} whileInView={{
              opacity: 1,
              x: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.6
            }} className="grid grid-cols-1 gap-6">
                <div className="bg-secondary rounded-xl p-6">
                  <Sparkles className="text-primary mb-4" size={32} />
                  <h3 className="font-semibold text-foreground mb-2 text-lg">Timeless Design</h3>
                  <p className="text-foreground/70 text-sm leading-relaxed">
                    Designed to outlast every passing trend.
                  </p>
                </div>
                <div className="bg-secondary rounded-xl p-6">
                  <Heart className="text-primary mb-4" size={32} />
                  <h3 className="font-semibold text-foreground mb-2 text-lg">Premium Quality</h3>
                  <p className="text-foreground/70 text-sm leading-relaxed">
                    Carefully selected materials for ultimate comfort.
                  </p>
                </div>
                <div className="bg-secondary rounded-xl p-6">
                  <Shield className="text-primary mb-4" size={32} />
                  <h3 className="font-semibold text-foreground mb-2 text-lg">Trusted by You</h3>
                  <p className="text-foreground/70 text-sm leading-relaxed">
                    Committed to your satisfaction, season after season.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 bg-secondary">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6
          }}>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" style={{
              fontFamily: 'Playfair Display, serif',
              textWrap: 'balance'
            }}>
                Contact Us
              </h2>
              <p className="text-foreground/80 leading-relaxed mb-8 max-w-2xl mx-auto">
                Have questions about our products? Our team is ready to help you find the perfect solution.
              </p>
              <a href="https://wa.me/6285947467736" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-md font-semibold hover:bg-primary/90 transition-all duration-300 active:scale-[0.98]">
                Contact Us
                <ArrowRight size={20} />
              </a>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </>;
}
export default HomePage;