"use client"
import Link from 'next/link';
import { MapPin, PawPrint, Users } from 'lucide-react';
import React from 'react';

const Footer = () => {
    return (
        <div>
            <footer className="border-t border-stone-200 bg-[#fffaf5] px-5 py-12 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 md:flex-row md:justify-between">
          <div className="max-w-xs">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-[#f27d52] text-white">
                <PawPrint size={19} />
              </span>
              <span className="text-lg font-bold text-[#293241]">
                Stay<span className="text-[#f27d52]">Care</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-6 text-[#687382]">
              A kinder community for every paw. Together, we can make care
              contagious.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-16 gap-y-8 text-sm sm:grid-cols-3">
            <div>
              <p className="mb-3 font-bold text-[#293241]">Explore</p>
              <Link
                href="#features"
                className="block py-1 text-[#687382] hover:text-[#e46238]"
              >
                Our mission
              </Link>
              <Link
                href="#gallery"
                className="block py-1 text-[#687382] hover:text-[#e46238]"
              >
                Gallery
              </Link>
            </div>
            <div>
              <p className="mb-3 font-bold text-[#293241]">Get involved</p>
              <Link
                href="/events"
                className="block py-1 text-[#687382] hover:text-[#e46238]"
              >
                Find events
              </Link>
              <Link
                href="/events/create"
                className="block py-1 text-[#687382] hover:text-[#e46238]"
              >
                Create an event
              </Link>
            </div>
            <div>
              <p className="mb-3 font-bold text-[#293241]">Contact</p>
              <p className="flex items-center gap-2 py-1 text-[#687382]">
                <MapPin size={15} /> Dhaka, Bangladesh
              </p>
              <p className="flex items-center gap-2 py-1 text-[#687382]">
                <Users size={15} /> Community first
              </p>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-7xl border-t border-stone-200 pt-5 text-xs text-[#87909c]">
          © 2026 StayCare. Made with care for every paw.
        </div>
      </footer>
        </div>
    );
};

export default Footer;
