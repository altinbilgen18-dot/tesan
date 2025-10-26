"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Mail,
  Phone,
  MapPin,
  Zap,
  Cog,
  Car,
  Leaf,
  ArrowRight,
  Battery,
  Plug,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { useEffect, useRef, useState } from "react"

export default function TesanPage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false)
  const [isProjectsModalOpen, setIsProjectsModalOpen] = useState(false)
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0)

  const projects = [
    {
      title: "Otomasyon Projeleri",
      icon: Cog,
      description:
        "Endüstriyel tesisler için tam entegre PLC tabanlı otomasyon sistemleri, SCADA kontrol panelleri ve akıllı üretim hattı çözümleri.",
      details: [
        "Otomotiv yan sanayi fabrika otomasyonu",
        "Konveyör sistemleri ve robotik entegrasyon",
        "Kalite kontrol ve izleme sistemleri",
        "PLC programlama ve sistem entegrasyonu",
        "SCADA ve HMI arayüz tasarımı",
        "Endüstri 4.0 uyumlu akıllı fabrika çözümleri",
      ],
    },
    {
      title: "Elektrikli Şarj İstasyonları",
      icon: Plug,
      description:
        "Yeni nesil elektrikli araç şarj istasyonları kurulumu, bakımı ve akıllı şarj yönetim sistemleri ile enerji verimliliği.",
      details: [
        "AC/DC hızlı şarj istasyonu montajı",
        "Akıllı şarj yönetimi ve ödeme sistemleri",
        "Filo şarj altyapısı ve enerji optimizasyonu",
        "22kW - 350kW arası şarj gücü seçenekleri",
        "Uzaktan izleme ve yönetim platformu",
        "Yenilenebilir enerji entegrasyonu",
      ],
    },
    {
      title: "Elektrikli Otobüsler",
      icon: Battery,
      description:
        "Elektrikli otobüs filosu için tam elektrik sistemi tasarımı, batarya yönetim sistemleri ve toplu taşıma çözümleri.",
      details: [
        "50+ araçlık e-otobüs filosu elektrik sistemi",
        "Batarya yönetim ve termal kontrol sistemleri",
        "Filo izleme ve bakım yönetim platformu",
        "Yüksek voltaj güvenlik sistemleri",
        "Enerji geri kazanım sistemleri",
        "7/24 teknik destek ve bakım hizmetleri",
      ],
    },
  ]

  const scrollToContact = () => {
    const contactSection = document.getElementById("iletisim")
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  const nextProject = () => {
    setCurrentProjectIndex((prev) => (prev + 1) % projects.length)
  }

  const prevProject = () => {
    setCurrentProjectIndex((prev) => (prev - 1 + projects.length) % projects.length)
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up")
          }
        })
      },
      { threshold: 0.1 },
    )

    document.querySelectorAll(".fade-in-section").forEach((el) => {
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const currentProject = projects[currentProjectIndex]
  const ProjectIcon = currentProject.icon

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-navy/80 backdrop-blur-md border-b border-electric/20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-electric rounded-lg flex items-center justify-center">
                <span className="text-2xl font-bold text-navy">T</span>
              </div>
              <div className="hidden md:block">
                <div className="text-white font-bold text-lg leading-tight">TESAN</div>
                <div className="text-electric text-xs">Elektrik & Otomasyon</div>
              </div>
            </div>
            <div className="hidden lg:flex items-center gap-8">
              <a href="#hakkimizda" className="text-gray-300 hover:text-electric transition-colors">
                Hakkımızda
              </a>
              <a href="#hizmetler" className="text-gray-300 hover:text-electric transition-colors">
                Hizmetler
              </a>
              <a href="#projeler" className="text-gray-300 hover:text-electric transition-colors">
                Projeler
              </a>
              <a href="#iletisim" className="text-gray-300 hover:text-electric transition-colors">
                İletişim
              </a>
            </div>
            <Button
              onClick={() => setIsQuoteModalOpen(true)}
              className="bg-electric text-navy hover:bg-electric/90 hover:shadow-[0_0_20px_rgba(0,191,255,0.5)] transition-all"
            >
              Teklif Alın
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-navy via-navy-dark to-black pt-20"
      >
        {/* Animated Background Lines */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-electric to-transparent animate-pulse"></div>
          <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-electric to-transparent animate-pulse delay-1000"></div>
          <div className="absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-electric to-transparent animate-pulse delay-2000"></div>
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <div className="inline-block mb-6 px-4 py-2 bg-electric/10 border border-electric/30 rounded-full">
              <span className="text-electric text-sm font-medium">20 Yıllık Deneyim</span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight text-balance">
              Endüstride Gücü,
              <br />
              <span className="text-electric">Geleceğe Taşıyoruz</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed text-pretty">
              Elektrikli Araç Sistemleri, Otomasyon ve Mühendislikte 20 Yıllık Deneyim
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => setIsProjectsModalOpen(true)}
                className="bg-electric text-navy hover:bg-electric/90 hover:shadow-[0_0_30px_rgba(0,191,255,0.6)] transition-all text-lg px-8 py-6"
              >
                Projelerimizi Keşfet
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={scrollToContact}
                className="border-electric text-electric hover:bg-electric/10 text-lg px-8 py-6 bg-transparent"
              >
                Bizimle İletişime Geçin
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="hakkimizda" className="py-24 bg-gradient-to-b from-black to-navy-dark fade-in-section">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Hakkımızda</h2>
              <div className="w-24 h-1 bg-electric mx-auto"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold text-white mb-6">Tesan Elektrik ve Otomotiv Otomasyon</h3>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  2005 yılında kurulan Tesan Elektrik, motorlu taşıtların elektrik, otomasyon, montaj ve bakım
                  hizmetlerinde 20 yıllık deneyime sahip öncü bir Türk mühendislik firmasıdır.
                </p>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  Koç Üniversitesi Elektrik-Elektronik Mühendisliği mezunu Proje Yöneticimiz Bayram Kızılboğa
                  liderliğinde, elektrikli araç teknolojileri ve endüstriyel otomasyon alanında yenilikçi çözümler
                  sunuyoruz.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  Sürdürülebilir mühendislik ve enerji verimliliği odaklı projelerimizle, Türkiye'nin geleceğine değer
                  katıyoruz.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Card className="bg-navy border-electric/20 p-6 hover:border-electric/50 transition-all">
                  <div className="text-4xl font-bold text-electric mb-2">20+</div>
                  <div className="text-gray-300">Yıllık Deneyim</div>
                </Card>
                <Card className="bg-navy border-electric/20 p-6 hover:border-electric/50 transition-all">
                  <div className="text-4xl font-bold text-electric mb-2">500+</div>
                  <div className="text-gray-300">Tamamlanan Proje</div>
                </Card>
                <Card className="bg-navy border-electric/20 p-6 hover:border-electric/50 transition-all">
                  <div className="text-4xl font-bold text-electric mb-2">100%</div>
                  <div className="text-gray-300">Müşteri Memnuniyeti</div>
                </Card>
                <Card className="bg-navy border-electric/20 p-6 hover:border-electric/50 transition-all">
                  <div className="text-4xl font-bold text-electric mb-2">5+</div>
                  <div className="text-gray-300">Ülkede Deneyim</div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="hizmetler" className="py-24 bg-navy-dark fade-in-section">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Hizmetlerimiz</h2>
              <div className="w-24 h-1 bg-electric mx-auto mb-6"></div>
              <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                Otomotiv ve endüstriyel otomasyon alanında kapsamlı çözümler sunuyoruz
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-gradient-to-br from-navy to-navy-dark border-electric/20 p-8 hover:border-electric/50 hover:shadow-[0_0_30px_rgba(0,191,255,0.2)] transition-all group">
                <div className="w-16 h-16 bg-electric/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-electric/20 transition-all">
                  <Car className="w-8 h-8 text-electric" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Elektrikli Araç Elektrik Sistemleri</h3>
                <p className="text-gray-300 leading-relaxed">
                  Elektrikli araçlar için gelişmiş elektrik sistemleri tasarımı, montajı ve bakımı. Yeni nesil EV
                  teknolojileri ile geleceğe hazır çözümler.
                </p>
              </Card>

              <Card className="bg-gradient-to-br from-navy to-navy-dark border-electric/20 p-8 hover:border-electric/50 hover:shadow-[0_0_30px_rgba(0,191,255,0.2)] transition-all group">
                <div className="w-16 h-16 bg-electric/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-electric/20 transition-all">
                  <Cog className="w-8 h-8 text-electric" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Endüstriyel Otomasyon</h3>
                <p className="text-gray-300 leading-relaxed">
                  PLC programlama, SCADA sistemleri ve endüstriyel kontrol çözümleri ile üretim süreçlerinizi optimize
                  ediyoruz.
                </p>
              </Card>

              <Card className="bg-gradient-to-br from-navy to-navy-dark border-electric/20 p-8 hover:border-electric/50 hover:shadow-[0_0_30px_rgba(0,191,255,0.2)] transition-all group">
                <div className="w-16 h-16 bg-electric/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-electric/20 transition-all">
                  <Zap className="w-8 h-8 text-electric" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Montaj & Bakım Hizmetleri</h3>
                <p className="text-gray-300 leading-relaxed">
                  Profesyonel montaj, periyodik bakım ve onarım hizmetleri ile sistemlerinizin kesintisiz çalışmasını
                  sağlıyoruz.
                </p>
              </Card>

              <Card className="bg-gradient-to-br from-navy to-navy-dark border-electric/20 p-8 hover:border-electric/50 hover:shadow-[0_0_30px_rgba(0,191,255,0.2)] transition-all group">
                <div className="w-16 h-16 bg-electric/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-electric/20 transition-all">
                  <Leaf className="w-8 h-8 text-electric" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Enerji Verimliliği Projeleri</h3>
                <p className="text-gray-300 leading-relaxed">
                  Sürdürülebilir enerji çözümleri ve verimlilik artırıcı projeler ile maliyetlerinizi düşürüyor, çevreye
                  katkı sağlıyoruz.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projeler" className="py-24 bg-gradient-to-b from-navy-dark to-black fade-in-section">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Projelerimizi Keşfet</h2>
              <div className="w-24 h-1 bg-electric mx-auto mb-6"></div>
              <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                Elektrikli araç teknolojileri ve endüstriyel otomasyon alanında gerçekleştirdiğimiz öncü projeler
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <Card className="bg-navy border-electric/20 overflow-hidden hover:border-electric/50 hover:shadow-[0_0_30px_rgba(0,191,255,0.2)] transition-all group">
                <div className="aspect-video bg-gradient-to-br from-electric/20 to-navy-dark flex items-center justify-center">
                  <Cog className="w-16 h-16 text-electric/50 group-hover:scale-110 transition-transform" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3">Otomasyon Projeleri</h3>
                  <p className="text-gray-300 text-sm leading-relaxed mb-4">
                    Endüstriyel tesisler için tam entegre PLC tabanlı otomasyon sistemleri, SCADA kontrol panelleri ve
                    akıllı üretim hattı çözümleri.
                  </p>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li className="flex items-start gap-2">
                      <span className="text-electric mt-1">•</span>
                      <span>Otomotiv yan sanayi fabrika otomasyonu</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-electric mt-1">•</span>
                      <span>Konveyör sistemleri ve robotik entegrasyon</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-electric mt-1">•</span>
                      <span>Kalite kontrol ve izleme sistemleri</span>
                    </li>
                  </ul>
                </div>
              </Card>

              <Card className="bg-navy border-electric/20 overflow-hidden hover:border-electric/50 hover:shadow-[0_0_30px_rgba(0,191,255,0.2)] transition-all group">
                <div className="aspect-video bg-gradient-to-br from-electric/20 to-navy-dark flex items-center justify-center">
                  <Plug className="w-16 h-16 text-electric/50 group-hover:scale-110 transition-transform" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3">Elektrikli Şarj İstasyonları</h3>
                  <p className="text-gray-300 text-sm leading-relaxed mb-4">
                    Yeni nesil elektrikli araç şarj istasyonları kurulumu, bakımı ve akıllı şarj yönetim sistemleri ile
                    enerji verimliliği.
                  </p>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li className="flex items-start gap-2">
                      <span className="text-electric mt-1">•</span>
                      <span>AC/DC hızlı şarj istasyonu montajı</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-electric mt-1">•</span>
                      <span>Akıllı şarj yönetimi ve ödeme sistemleri</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-electric mt-1">•</span>
                      <span>Filo şarj altyapısı ve enerji optimizasyonu</span>
                    </li>
                  </ul>
                </div>
              </Card>

              <Card className="bg-navy border-electric/20 overflow-hidden hover:border-electric/50 hover:shadow-[0_0_30px_rgba(0,191,255,0.2)] transition-all group">
                <div className="aspect-video bg-gradient-to-br from-electric/20 to-navy-dark flex items-center justify-center">
                  <Battery className="w-16 h-16 text-electric/50 group-hover:scale-110 transition-transform" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3">Elektrikli Otobüsler</h3>
                  <p className="text-gray-300 text-sm leading-relaxed mb-4">
                    Elektrikli otobüs filosu için tam elektrik sistemi tasarımı, batarya yönetim sistemleri ve toplu
                    taşıma çözümleri.
                  </p>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li className="flex items-start gap-2">
                      <span className="text-electric mt-1">•</span>
                      <span>50+ araçlık e-otobüs filosu elektrik sistemi</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-electric mt-1">•</span>
                      <span>Batarya yönetim ve termal kontrol sistemleri</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-electric mt-1">•</span>
                      <span>Filo izleme ve bakım yönetim platformu</span>
                    </li>
                  </ul>
                </div>
              </Card>
            </div>

            <div className="bg-gradient-to-r from-navy to-navy-dark border border-electric/20 rounded-lg p-8 text-center">
              <h3 className="text-2xl font-bold text-white mb-4">Projeleriniz İçin Bizimle İletişime Geçin</h3>
              <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                20 yıllık deneyimimiz ve uzman ekibimizle, elektrikli araç sistemleri ve endüstriyel otomasyon
                projelerinizde yanınızdayız.
              </p>
              <Button
                onClick={() => setIsQuoteModalOpen(true)}
                className="bg-electric text-navy hover:bg-electric/90 hover:shadow-[0_0_30px_rgba(0,191,255,0.6)] transition-all"
              >
                Ücretsiz Teklif Alın
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-24 bg-gradient-to-b from-black to-navy-dark fade-in-section">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Vizyonumuz & Misyonumuz</h2>
              <div className="w-24 h-1 bg-electric mx-auto"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <div className="order-2 md:order-1">
                <div className="space-y-8">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-electric/10 rounded-lg flex items-center justify-center">
                        <Zap className="w-6 h-6 text-electric" />
                      </div>
                      <h3 className="text-2xl font-bold text-electric">Vizyonumuz</h3>
                    </div>
                    <p className="text-gray-300 leading-relaxed">
                      Türkiye'nin elektrikli araç teknolojileri ve endüstriyel otomasyon alanında öncü mühendislik
                      firması olmak. Sürdürülebilir enerji çözümleri ile geleceğin akıllı fabrikalarını ve yeşil ulaşım
                      sistemlerini inşa etmek.
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-electric/10 rounded-lg flex items-center justify-center">
                        <Cog className="w-6 h-6 text-electric" />
                      </div>
                      <h3 className="text-2xl font-bold text-electric">Misyonumuz</h3>
                    </div>
                    <p className="text-gray-300 leading-relaxed">
                      20 yıllık deneyimimiz ve mühendislik uzmanlığımızla, müşterilerimize en yüksek kalitede elektrikli
                      araç sistemleri ve otomasyon çözümleri sunmak. Yenilikçi teknolojiler ve güvenilir hizmet
                      anlayışıyla, Türk sanayisinin dijital dönüşümüne katkı sağlamak.
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-electric/10 rounded-lg flex items-center justify-center">
                        <Leaf className="w-6 h-6 text-electric" />
                      </div>
                      <h3 className="text-2xl font-bold text-electric">Değerlerimiz</h3>
                    </div>
                    <ul className="space-y-3 text-gray-300">
                      <li className="flex items-start gap-3">
                        <span className="text-electric mt-1">•</span>
                        <span>
                          <strong className="text-white">Mükemmellik:</strong> Her projede en yüksek kalite standartları
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-electric mt-1">•</span>
                        <span>
                          <strong className="text-white">Yenilikçilik:</strong> Sürekli gelişim ve teknoloji takibi
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-electric mt-1">•</span>
                        <span>
                          <strong className="text-white">Güvenilirlik:</strong> Sözümüzde duran, zamanında teslim eden
                          ekip
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-electric mt-1">•</span>
                        <span>
                          <strong className="text-white">Sürdürülebilirlik:</strong> Çevre dostu ve enerji verimli
                          çözümler
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="order-1 md:order-2">
                <div className="relative">
                  <div className="absolute inset-0 bg-electric/20 rounded-2xl blur-3xl"></div>
                  <Card className="relative bg-gradient-to-br from-navy to-navy-dark border-electric/30 p-2 overflow-hidden">
                    <img
                      src="/images/bayram.jpg"
                      alt="Bayram Kızılboğa - Proje Yöneticisi"
                      className="w-full h-auto rounded-xl"
                    />
                  </Card>
                  <div className="mt-6 text-center">
                    <h4 className="text-xl font-bold text-white">Bayram Kızılboğa</h4>
                    <p className="text-electric">Proje Yöneticisi</p>
                    <p className="text-gray-400 text-sm mt-2">Koç Üniversitesi Elektrik-Elektronik Mühendisliği</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="iletisim" className="py-24 bg-navy-dark fade-in-section">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">İletişim</h2>
              <div className="w-24 h-1 bg-electric mx-auto mb-6"></div>
              <p className="text-gray-300 text-lg max-w-2xl mx-auto">Projeleriniz için bizimle iletişime geçin</p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold text-white mb-6">İletişim Bilgileri</h3>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-electric/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-electric" />
                    </div>
                    <div>
                      <div className="font-semibold text-white mb-1">Adres</div>
                      <div className="text-gray-300">
                        Güney Mah. Sümbül Sok. No:306
                        <br />
                        Körfez / Kocaeli
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-electric/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-electric" />
                    </div>
                    <div>
                      <div className="font-semibold text-white mb-1">Telefon</div>
                      <div className="space-y-1">
                        <div>
                          <a
                            href="tel:+902625281010"
                            className="text-gray-300 hover:text-electric transition-colors block"
                          >
                            +90 262 528 10 10
                          </a>
                        </div>
                        <div>
                          <a
                            href="tel:+905316183404"
                            className="text-gray-300 hover:text-electric transition-colors block"
                          >
                            +90 531 618 34 04
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-electric/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-electric" />
                    </div>
                    <div>
                      <div className="font-semibold text-white mb-1">E-posta</div>
                      <div className="space-y-1">
                        <div>
                          <a
                            href="mailto:info@tesanelektrik.com"
                            className="text-gray-300 hover:text-electric transition-colors block"
                          >
                            info@tesanelektrik.com
                          </a>
                        </div>
                        <div>
                          <a
                            href="mailto:bayramkzlbeg@gmail.com"
                            className="text-gray-300 hover:text-electric transition-colors block"
                          >
                            bayramkzlbeg@gmail.com
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-navy border border-electric/20 rounded-lg">
                  <h4 className="font-semibold text-white mb-3">Şirket Bilgileri</h4>
                  <div className="space-y-2 text-sm text-gray-300">
                    <div>
                      <span className="text-electric">Vergi Dairesi:</span> Körfez / Kocaeli
                    </div>
                    <div>
                      <span className="text-electric">Vergi No:</span> 27345678901
                    </div>
                    <div>
                      <span className="text-electric">Kuruluş:</span> 01.01.2005
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white mb-6">Konum</h3>
                <div className="aspect-video bg-navy border border-electric/20 rounded-lg overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.9!2d29.7!3d40.76!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQ1JzM2LjAiTiAyOcKwNDInMDAuMCJF!5e0!3m2!1str!2str!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="grayscale"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-electric/20 py-8">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-electric rounded-lg flex items-center justify-center">
                <span className="text-xl font-bold text-navy">T</span>
              </div>
              <div>
                <div className="text-white font-bold text-sm">TESAN</div>
                <div className="text-electric text-xs">Elektrik & Otomasyon</div>
              </div>
            </div>
            <div className="text-gray-400 text-sm text-center">
              © 2025 Tesan Elektrik ve Otomotiv Otomasyon Ltd. Şti. | Tüm Hakları Saklıdır.
            </div>
          </div>
        </div>
      </footer>

      <Dialog open={isQuoteModalOpen} onOpenChange={setIsQuoteModalOpen}>
        <DialogContent className="bg-navy border-electric/30 text-white max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-electric">Teklif Alın</DialogTitle>
            <DialogDescription className="text-gray-300">
              Projeniz için ücretsiz teklif almak üzere bilgilerinizi paylaşın. En kısa sürede size dönüş yapacağız.
            </DialogDescription>
          </DialogHeader>
          <form className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-gray-200">
                Ad Soyad
              </Label>
              <Input
                id="name"
                placeholder="Adınız ve soyadınız"
                className="bg-navy-dark border-electric/20 text-white placeholder:text-gray-500 focus:border-electric"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-200">
                E-posta
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="ornek@email.com"
                className="bg-navy-dark border-electric/20 text-white placeholder:text-gray-500 focus:border-electric"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-gray-200">
                Telefon
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+90 5XX XXX XX XX"
                className="bg-navy-dark border-electric/20 text-white placeholder:text-gray-500 focus:border-electric"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message" className="text-gray-200">
                Proje Detayları
              </Label>
              <Textarea
                id="message"
                placeholder="Projeniz hakkında kısaca bilgi verin..."
                rows={4}
                className="bg-navy-dark border-electric/20 text-white placeholder:text-gray-500 focus:border-electric resize-none"
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-electric text-navy hover:bg-electric/90 hover:shadow-[0_0_20px_rgba(0,191,255,0.5)] transition-all"
            >
              Gönder
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={isProjectsModalOpen} onOpenChange={setIsProjectsModalOpen}>
        <DialogContent className="bg-navy border-electric/30 text-white max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-3xl font-bold text-electric flex items-center gap-3">
              <ProjectIcon className="w-8 h-8" />
              {currentProject.title}
            </DialogTitle>
          </DialogHeader>

          <div className="mt-4 space-y-6">
            <p className="text-gray-300 leading-relaxed text-lg">{currentProject.description}</p>

            <div>
              <h4 className="text-xl font-semibold text-white mb-4">Proje Kapsamı:</h4>
              <ul className="space-y-3">
                {currentProject.details.map((detail, index) => (
                  <li key={index} className="flex items-start gap-3 text-gray-300">
                    <span className="text-electric mt-1 text-xl">•</span>
                    <span className="leading-relaxed">{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-electric/20">
              <Button
                variant="outline"
                onClick={prevProject}
                className="border-electric/30 text-electric hover:bg-electric/10 bg-transparent"
              >
                <ChevronLeft className="w-5 h-5 mr-1" />
                Önceki
              </Button>

              <div className="flex gap-2">
                {projects.map((_, index) => (
                  <div
                    key={index}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentProjectIndex ? "bg-electric w-8" : "bg-electric/30"
                    }`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                onClick={nextProject}
                className="border-electric/30 text-electric hover:bg-electric/10 bg-transparent"
              >
                Sonraki
                <ChevronRight className="w-5 h-5 ml-1" />
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
