import ProductShell from '@/components/product/ProductShell'
import { ChevronRight, Star, Truck, RefreshCw, Shield, Leaf } from 'lucide-react'
import { Product } from '@/types'
import ImageGallery from '@/components/product/ImageGallery'
import ProductInfo from '@/components/product/ProductInfo'
import AccordionSection from '@/components/AccordionSection'
import products from '@/demo_products.json'
import Link from 'next/link'

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = products.find((p: any) => p.id === params.id) as any
  const relatedProducts = products.filter((p: any) => p.category === product?.category && p.id !== product?.id).slice(0, 4)

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900">
        <div className="text-center animate-fade-in">
          <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
            <svg className="w-12 h-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M12 20a8 8 0 100-16 8 8 0 000 16z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Product Not Found</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-6">The product you requested does not exist or has been removed.</p>
          <Link href="/catalog" className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 text-white font-semibold rounded-xl hover:bg-purple-700 transition-colors">
            Browse Products
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    )
  }

  const features = [
    { icon: Truck, text: 'Free shipping over $50' },
    { icon: RefreshCw, text: '30-day returns' },
    { icon: Shield, text: 'Secure checkout' },
    { icon: Leaf, text: 'Eco-friendly' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
        <nav className="flex items-center space-x-2 text-sm overflow-x-auto pb-2">
          <Link href="/" className="text-gray-500 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors whitespace-nowrap">Home</Link>
          <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <Link href={`/${product.category.toLowerCase()}`} className="text-gray-500 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors capitalize whitespace-nowrap">{product.category}</Link>
          <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <Link href={`/${product.category.toLowerCase()}/${product.subcategory?.toLowerCase()}`} className="text-gray-500 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors capitalize whitespace-nowrap">{product.subcategory}</Link>
          <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <span className="text-gray-900 dark:text-white font-medium truncate">{product.name}</span>
        </nav>
      </div>

      {/* Product Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Product Shell (client) */}
          <ProductShell product={product} />
        </div>

        {/* Trust Features */}
        <div className="mt-10 sm:mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 p-6 sm:p-8 bg-white dark:bg-gray-800/50 rounded-2xl border border-gray-100 dark:border-gray-700/50 shadow-sm">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform">
                <feature.icon className="w-5 h-5" />
              </div>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{feature.text}</span>
            </div>
          ))}
        </div>

        {/* Product Details Accordion */}
        <div className="mt-12 sm:mt-16 space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Product Details</h2>
          
          <div className="bg-white dark:bg-gray-800/50 rounded-2xl border border-gray-100 dark:border-gray-700/50 overflow-hidden">
            <AccordionSection title="Materials & Care" defaultOpen>
              <div className="space-y-4 p-1">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Materials</h4>
                    <p className="text-gray-600 dark:text-gray-400">
                      {Array.isArray(product?.sustainability?.materials)
                        ? product.sustainability.materials.join(', ')
                        : (product?.sustainability?.materials ? String(product.sustainability.materials) : 'Premium quality materials')}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Care Instructions</h4>
                    <p className="text-gray-600 dark:text-gray-400">
                      Machine wash cold, hang dry. Do not bleach or iron directly on print.
                    </p>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Certifications</h4>
                  <div className="flex flex-wrap gap-2">
                    {Array.isArray(product?.sustainability?.certifications) && product.sustainability.certifications.length > 0
                      ? product.sustainability.certifications.map((cert: string, i: number) => (
                          <span key={i} className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-sm rounded-full font-medium">{cert}</span>
                        ))
                      : <span className="text-gray-600 dark:text-gray-400">Eco-conscious production</span>}
                  </div>
                </div>
              </div>
            </AccordionSection>

            <AccordionSection title="Sizing Guide">
              <div className="overflow-x-auto p-1">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 font-semibold text-gray-900 dark:text-white">Size</th>
                      <th className="text-left py-3 font-semibold text-gray-900 dark:text-white">Bust</th>
                      <th className="text-left py-3 font-semibold text-gray-900 dark:text-white">Waist</th>
                      <th className="text-left py-3 font-semibold text-gray-900 dark:text-white">Hips</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-600 dark:text-gray-400">
                    <tr className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                      <td className="py-3 font-medium">XS</td>
                      <td className="py-3">32-34&quot;</td>
                      <td className="py-3">24-26&quot;</td>
                      <td className="py-3">34-36&quot;</td>
                    </tr>
                    <tr className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                      <td className="py-3 font-medium">S</td>
                      <td className="py-3">34-36&quot;</td>
                      <td className="py-3">26-28&quot;</td>
                      <td className="py-3">36-38&quot;</td>
                    </tr>
                    <tr className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                      <td className="py-3 font-medium">M</td>
                      <td className="py-3">36-38&quot;</td>
                      <td className="py-3">28-30&quot;</td>
                      <td className="py-3">38-40&quot;</td>
                    </tr>
                    <tr className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                      <td className="py-3 font-medium">L</td>
                      <td className="py-3">38-40&quot;</td>
                      <td className="py-3">30-32&quot;</td>
                      <td className="py-3">40-42&quot;</td>
                    </tr>
                    <tr className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                      <td className="py-3 font-medium">XL</td>
                      <td className="py-3">40-42&quot;</td>
                      <td className="py-3">32-34&quot;</td>
                      <td className="py-3">42-44&quot;</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </AccordionSection>

            <AccordionSection title="Sustainability">
              <div className="space-y-4 p-1">
                <p className="text-gray-600 dark:text-gray-400">
                  This product is made with sustainable materials and ethical manufacturing practices.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {['Carbon-neutral shipping', 'Recyclable packaging', 'Fair trade certified', 'Water-conscious production'].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                      <div className="w-5 h-5 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                        <svg className="w-3 h-3 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </AccordionSection>

            <AccordionSection title={`Reviews (${product.reviewCount})`}>
              <div className="space-y-6 p-1">
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <span className="text-5xl font-bold text-gray-900 dark:text-white">{product.rating}</span>
                    <div className="flex items-center justify-center mt-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${
                            i < Math.floor(product.rating)
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300 dark:text-gray-600'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                      {product.reviewCount} reviews
                    </p>
                  </div>
                  <div className="flex-1 space-y-2">
                    {[5, 4, 3, 2, 1].map((stars) => {
                      const percentage = stars === 5 ? 70 : stars === 4 ? 20 : stars === 3 ? 7 : stars === 2 ? 2 : 1;
                      return (
                        <div key={stars} className="flex items-center gap-2">
                          <span className="text-sm text-gray-600 dark:text-gray-400 w-8">{stars} ★</span>
                          <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-yellow-400 rounded-full transition-all duration-500"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                          <span className="text-sm text-gray-500 dark:text-gray-400 w-12 text-right">{percentage}%</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
                
                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <button className="w-full py-3 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white font-semibold rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                    Write a Review
                  </button>
                </div>
              </div>
            </AccordionSection>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 sm:mt-20">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">You May Also Like</h2>
              <Link href={`/${product.category.toLowerCase()}`} className="text-purple-600 dark:text-purple-400 font-semibold hover:underline">
                View All
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.map((relatedProduct: any) => (
                <Link
                  key={relatedProduct.id}
                  href={`/product/${relatedProduct.id}`}
                  className="group bg-white dark:bg-gray-800/50 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-700/50 hover:shadow-xl hover:shadow-purple-500/10 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="aspect-[3/4] relative overflow-hidden bg-gray-100 dark:bg-gray-800">
                    <img
                      src={relatedProduct.colors?.[0]?.images?.[0] || '/api/placeholder/300/400'}
                      alt={relatedProduct.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {relatedProduct.price?.sale && (
                      <div className="absolute top-3 left-3 px-2 py-1 bg-red-500 text-white text-xs font-bold rounded-lg">
                        Sale
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 dark:text-white text-sm line-clamp-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                      {relatedProduct.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-2">
                      {relatedProduct.price?.sale ? (
                        <>
                          <span className="font-bold text-gray-900 dark:text-white">${relatedProduct.price.sale}</span>
                          <span className="text-gray-500 line-through text-sm">${relatedProduct.price.regular}</span>
                        </>
                      ) : (
                        <span className="font-bold text-gray-900 dark:text-white">${relatedProduct.price?.regular || relatedProduct.price}</span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}