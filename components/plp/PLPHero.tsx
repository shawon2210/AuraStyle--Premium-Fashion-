interface PLPHeroProps {
  gender: 'Women' | 'Men'
}

export default function PLPHero({ gender }: PLPHeroProps) {
  const content = {
    Women: {
      title: 'Curated for Her',
      subtitle: 'Timeless Styles, Conscious Craft',
      image: 'https://picsum.photos/1920/400?random=200'
    },
    Men: {
      title: 'Designed for Him',
      subtitle: 'Minimal Forms, Maximum Integrity',
      image: 'https://picsum.photos/1920/400?random=201'
    }
  }

  const { title, subtitle, image } = content[gender]

  return (
    <section className="relative h-[300px] md:h-[400px] bg-gray-100">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${image})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-30" />
      </div>
      
      <div className="relative z-10 h-full flex items-center justify-center text-center text-white px-4">
        <div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold mb-2">
            {title}
          </h1>
          <p className="text-lg md:text-xl opacity-90">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  )
}