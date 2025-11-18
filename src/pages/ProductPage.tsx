import oneRollImage from '../assets/onerollimage.png'
import componentsImage from '../assets/component2.png'
import qualityImage from '../assets/qualityimage.png'

export default function ProductPage() {
    return (
      <div>
        <section className="py-20 bg-gradient-to-br from-spider-lavender/20 to-white">
          <div className="max-w-7xl mx-auto px-6 flex">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl font-bold text-spider-slate mb-6">
                The Product
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
              WebTape is a hypoallergenic, moisture-activated spider silk medical tape designed for people with sensitive skin. It keeps devices in place for days while staying soft, breathable, and gentle enough for long-term wear.
              </p>
            </div>
              <div className="bg-spider-ice/30 rounded-3xl p-2 ml-40 inline-flex items-center justify-center">
                <img src={oneRollImage} alt="" className="max-w-md" />
              </div>
          </div>
        </section>
  
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-48 items-center">
              <div className="bg-[#B33951]/20 rounded-3xl p-2 inline-flex items-center justify-center">
                <img src={componentsImage} alt="" className="max-w-xs" />
              </div>
  
              <div>
                <h2 className="text-3xl font-bold text-spider-slate mb-6">
                  How It Works
                </h2>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-8 h-8 bg-spider-crimson text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                      1
                    </div>
                    <div>
                      <h3 className="font-semibold text-spider-slate mb-1">
                       Activate
                      </h3>
                      <p className="text-gray-600">
                       Lightly mist the adhesive side with water to trigger the moisture-activated grip.
                      </p>
                    </div>
                  </div>
  
                  <div className="flex gap-4">
                    <div className="w-8 h-8 bg-spider-crimson text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                      2
                    </div>
                    <div>
                      <h3 className="font-semibold text-spider-slate mb-1">
                       Apply & Conform
                      </h3>
                      <p className="text-gray-600">
                       Apply WebTape over the area. The silk layer naturally molds to the shape of the skin for a comfortable, secure hold.
                      </p>
                    </div>
                  </div>
  
                  <div className="flex gap-4">
                    <div className="w-8 h-8 bg-spider-crimson text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                      3
                    </div>
                    <div>
                      <h3 className="font-semibold text-spider-slate mb-1">
                        Wear & Remove
                      </h3>
                      <p className="text-gray-600">
                        Wear comfortably for extended periods thanks to its breathable silk and liquid-metal mesh. When it’s time to remove, add moisture and peel away gently with minimal residue.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-48 items-center">

              <div>
                <h2 className="text-3xl font-bold text-spider-slate mb-6">
                  Why We’re Different
                </h2>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-8 h-8 bg-spider-crimson text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                      1
                    </div>
                    <div>
                      <h3 className="font-semibold text-spider-slate mb-1">
                        Built for Sensitive Skin
                      </h3>
                      <p className="text-gray-600">
                       Our spider-silk substrate eliminates irritation, redness, and painful removal — even for the most reactive skin types.
                      </p>
                    </div>
                  </div>
  
                  <div className="flex gap-4">
                    <div className="w-8 h-8 bg-spider-crimson text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                      2
                    </div>
                    <div>
                      <h3 className="font-semibold text-spider-slate mb-1">
                        Breathable, Long-Wear Design
                      </h3>
                      <p className="text-gray-600">
                        Electrospun silk and SLiM mesh keep skin cool and dry, preventing sweat-lift and discomfort during extended use.
                      </p>
                    </div>
                  </div>
  
                  <div className="flex gap-4">
                    <div className="w-8 h-8 bg-spider-crimson text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                      3
                    </div>
                    <div>
                      <h3 className="font-semibold text-spider-slate mb-1">
                        Moisture-Activated Grip
                      </h3>
                      <p className="text-gray-600">
                        Activated with a light mist, our adhesive forms a secure, gentle seal — strong when you need it, painless when you don’t.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-2 inline-flex items-center justify-center">
                <img src={qualityImage} alt="" className="rounded-3xl h-[25rem] w-[30rem]" />
              </div>

            </div>
          </div>
        </section>
  
        <section className="py-20 bg-spider-slate text-white">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold mb-12">Key Features</h2>
            <div className="grid md:grid-cols-4 gap-8">
              <div>
                <div className="text-4xl mb-4">🕸️</div>
                <h3 className="font-semibold mb-2">Skin-Friendly</h3>
                <p className="text-gray-300 text-sm">
                 Gentle on sensitive skin
                </p>
              </div>
              <div>
                <div className="text-4xl mb-4">💨</div>
                <h3 className="font-semibold mb-2">Breathable & Comfortable</h3>
                <p className="text-gray-300 text-sm">Keeps skin cool, dry, and irritation-free</p>
              </div>
              <div>
                <div className="text-4xl mb-4">🧲</div>
                <h3 className="font-semibold mb-2">Strong, Flexible Hold</h3>
                <p className="text-gray-300 text-sm">Holds firmly, removes gently</p>
              </div>
              <div>
                <div className="text-4xl mb-4">🧪</div>
                <h3 className="font-semibold mb-2">Clinically Inspired Materials</h3>
                <p className="text-gray-300 text-sm">Bioengineered silk</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    )
  }