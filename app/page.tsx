'use client';

import { useState } from 'react';
import {
  Menu,
  X,
  BookOpen,
  Users,
  HandHeart,
  Mail,
  Phone,
  Instagram,
  Facebook,
} from 'lucide-react';
import Image from 'next/image';
import logo from '@/image/logo.png';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Beranda', href: '#beranda' },
    { name: 'Tentang', href: '#tentang' },
    { name: 'Program', href: '#program' },
    { name: 'Kontak', href: '#kontak' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-emerald-600 bg-emerald-700">
        <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo & Brand */}
            <div className="flex items-center gap-2">
              <div className="relative h-10 w-10 overflow-hidden rounded-full bg-white border border-gray-200">
                <Image
                 src={logo}
                  alt="Logo HIPPMAT"
                  width={40}
                  height={40}
                  className="object-cover"
                  />
              </div>
              <span className="text-lg font-bold text-white">HIPPMAT</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden items-center gap-8 lg:flex">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-sm text-white hover:text-emerald-100 transition-all duration-300 hover:scale-110 hover:font-semibold relative group"
                >
                  {item.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-300 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              ))}
            </div>

            {/* CTA & Mobile Menu */}
            <div className="flex items-center gap-4">
              <Button className="bg-white hover:bg-gray-100 text-emerald-700 hidden sm:inline-block" onClick={() => window.open('https://docs.google.com/forms/d/e/1FAIpQLSflLq3Llojl9zb2Y5WSTCtUTCIfaRrULA7vHwOkalV9VgZNWg/viewform', '_blank')}>
                Gabung
              </Button>
              <button
                className="lg:hidden text-white"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="border-t border-gray-100 py-3 mt-3">
              <div className="flex flex-col gap-3">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-gray-600 hover:text-emerald-700 text-sm"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                <Button className="bg-emerald-700 hover:bg-emerald-800 text-white w-full mt-2" onClick={() => window.open('https://s.id/HIPPMAT', '_blank')}>
                  Gabung HIPPMAT
                </Button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="beranda" className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 items-center">
            {/* Left: Text */}
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-5 leading-tight">
                Untuk Setiap Pemuda, Untuk Masa Depan Tomalehu.
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                HIPPMAT adalah wadah pemuda dan pelajar Tomalehu untuk belajar, berorganisasi, dan berkontribusi bagi desa.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button className="bg-emerald-700 hover:bg-emerald-800 text-white" onClick={() => window.open('https://docs.google.com/forms/d/e/1FAIpQLSflLq3Llojl9zb2Y5WSTCtUTCIfaRrULA7vHwOkalV9VgZNWg/viewform', '_blank')}>
                  Daftar Anggota
                </Button>
                <Button variant="outline" className="border-emerald-700 text-emerald-700 hover:bg-emerald-50" onClick={() => window.open('https://mypenatuhalnews.blogspot.com/2020/05/?m=1', '_blank')}>
                  Lihat Program
                </Button>
              </div>
            </div>

            {/* Right: Logo */}
            <div className="flex justify-center">
              <div className="relative w-64 h-64 bg-emerald-50 rounded-2xl flex items-center justify-center border border-emerald-200 overflow-hidden">
                <Image
                  src={logo}
                  alt="Logo HIPPMAT"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tentang Section */}
      <section id="tentang" className="bg-gray-50 py-16 border-b border-gray-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">Tentang HIPPMAT</h2>

          <div className="grid gap-6 md:grid-cols-3">
            {/* Card 1 */}
            <div className="bg-white p-6 rounded-lg border border-emerald-200">
              <div className="flex items-center gap-3 mb-4">
                <BookOpen className="h-6 w-6 text-emerald-700" />
                <h3 className="text-lg font-bold text-gray-900">Pendidikan</h3>
              </div>
              <p className="text-gray-600">
                Mendorong pemuda untuk terus belajar dan berkembang melalui berbagai program.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-6 rounded-lg border border-emerald-200">
              <div className="flex items-center gap-3 mb-4">
                <Users className="h-6 w-6 text-emerald-700" />
                <h3 className="text-lg font-bold text-gray-900">Kepemudaan</h3>
              </div>
              <p className="text-gray-600">
                Membentuk karakter, kepemimpinan, dan solidaritas antar pemuda.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-6 rounded-lg border border-emerald-200">
              <div className="flex items-center gap-3 mb-4">
                <HandHeart className="h-6 w-6 text-emerald-700" />
                <h3 className="text-lg font-bold text-gray-900">Sosial</h3>
              </div>
              <p className="text-gray-600">
                Berkontribusi nyata melalui kegiatan sosial dan pengabdian masyarakat.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Program Utama Section */}
      <section id="program" className="py-16 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">Program Utama</h2>

          <div className="space-y-4">
            <div className="flex gap-4 p-4 rounded-lg bg-white border border-gray-200 hover:border-emerald-300 transition-colors">
              <div className="flex-shrink-0">
                <BookOpen className="h-6 w-6 text-emerald-700 mt-1" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Pendidikan & Literasi</h3>
                <p className="text-gray-600 text-sm">Program bimbingan belajar, kelas literasi, dan pelatihan keterampilan.</p>
              </div>
            </div>

            <div className="flex gap-4 p-4 rounded-lg bg-white border border-gray-200 hover:border-emerald-300 transition-colors">
              <div className="flex-shrink-0">
                <HandHeart className="h-6 w-6 text-emerald-700 mt-1" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Kegiatan Sosial</h3>
                <p className="text-gray-600 text-sm">Bakti sosial, gotong royong, dan pengabdian masyarakat di desa.</p>
              </div>
            </div>

            <div className="flex gap-4 p-4 rounded-lg bg-white border border-gray-200 hover:border-emerald-300 transition-colors">
              <div className="flex-shrink-0">
                <Users className="h-6 w-6 text-emerald-700 mt-1" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Kepemimpinan Pemuda</h3>
                <p className="text-gray-600 text-sm">Pelatihan kepemimpinan, softskill, dan pembentukan karakter.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="kontak" className="bg-emerald-700 py-16 border-b border-emerald-600">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Mari Jadi Bagian dari Perubahan
          </h2>
          <p className="text-lg text-emerald-50 mb-8">
            Bersama HIPPMAT, kita tumbuh dan berkontribusi untuk Tomalehu.
          </p>
          <Button className="bg-white text-emerald-700 hover:bg-gray-50 font-semibold" onClick={() => window.open('https://s.id/HIPPMAT', '_blank')}>
            Gabung HIPPMAT
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Top Section */}
          <div className="mb-10 pb-10 border-b border-gray-700">
            <div className="flex items-center gap-2 mb-3">
              <div className="relative h-8 w-8 overflow-hidden rounded-full bg-white p-0.5 border border-gray-300">
                <Image
                  src={logo}
                  alt="HIPPMAT"
                  width={32}
                  height={32}
                  className="object-contain"
                />
              </div>
              <span className="text-lg font-bold">HIPPMAT</span>
            </div>
            <p className="text-gray-400 text-sm max-w-sm">
              Himpunan Pemuda Pelajar Tomalehu - wadah bagi pemuda untuk belajar dan berkontribusi.
            </p>
          </div>

          {/* Contact & Social */}
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h4 className="font-bold text-white mb-4">Hubungi Kami</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="mailto:Hippmatomalehu11@gmail.com"
                    className="text-gray-400 hover:text-white flex items-center gap-2"
                  >
                    <Mail className="h-4 w-4" />
                    Hippmatomalehu11@gmail.com
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/6282198167738"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white flex items-center gap-2"
                  >
                    <Phone className="h-4 w-4" />
                    +62 821-9816-7738
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">Media Sosial</h4>
              <div className="flex gap-3">
                <a
                  href="https://www.instagram.com/hippmatomalehu?igsh=ZGo4dmhseDNtZGdu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="https://www.facebook.com/share/1DbAUgt2QP/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white"
                >
                  <Facebook className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-8 pt-6 border-t border-gray-700 text-center text-xs text-gray-500">
            &copy; {new Date().getFullYear()} HIPPMAT. Semua hak dilindungi.
          </div>
        </div>
      </footer>
    </div>
  );
}
