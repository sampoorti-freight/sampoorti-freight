import { Plane, Ship, Truck, Warehouse, Package, Globe, ShieldCheck, Clock, MapPin, BarChart3, Lock, Zap } from 'lucide-react';
import React from 'react';

const servicesData = {
  'air-freight': {
    title: 'AIR FREIGHT',
    heroImage: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop',
    contentImage: 'https://images.unsplash.com/photo-1542296332-2e4473faf563?q=80&w=1000&auto=format&fit=crop',
    mainHeading: 'Fast & Reliable Air Freight Solutions',
    description: [
      'International air cargo solutions built for express shipments and time-sensitive deliveries. From airport-to-airport logistics to full door-to-door delivery, we handle the global freight coordination required to keep your business moving.',
      'Our team ensures secure cargo handling and provides complete shipment tracking throughout the entire journey, giving you peace of mind.'
    ],
    features: [
      'Fast international delivery',
      'Global airport network',
      'Real-time shipment tracking',
      'Secure cargo handling',
      'Time-critical shipping solutions'
    ],
    whyChooseIcons: [
      {
        icon: <Clock size={40} />,
        title: 'FAST DELIVERY',
        desc: 'Reliable transportation designed around your delivery timelines.'
      },
      {
        icon: <Globe size={40} />,
        title: 'GLOBAL NETWORK',
        desc: 'Connected logistics solutions across major international markets.'
      },
      {
        icon: <ShieldCheck size={40} />,
        title: 'SECURE HANDLING',
        desc: 'Professional cargo handling throughout the transportation process.'
      },
      {
        icon: <MapPin size={40} />,
        title: 'REAL-TIME TRACKING',
        desc: 'Track your shipment throughout its journey with absolute transparency.'
      }
    ]
  },
  'ocean-freight': {
    title: 'OCEAN FREIGHT',
    heroImage: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop',
    contentImage: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=1000&auto=format&fit=crop',
    mainHeading: 'Efficient Global Ocean Freight Solutions',
    description: [
      'Navigate global trade confidently with our comprehensive international sea freight services. We offer both Full Container Load (FCL) and Less than Container Load (LCL) options tailored to your volume requirements.',
      'From port-to-port transportation to complete door-to-door shipping, we manage container logistics, customs coordination, and optimization of global shipping routes.'
    ],
    features: [
      'Competitive ocean freight rates',
      'Global port coverage',
      'FCL & LCL solutions',
      'Secure container handling',
      'End-to-end shipment visibility'
    ],
    whyChooseIcons: [
      {
        icon: <Ship size={40} />,
        title: 'FLEXIBLE CAPACITY',
        desc: 'Adaptable container solutions tailored to your unique volume needs.'
      },
      {
        icon: <Globe size={40} />,
        title: 'PORT COVERAGE',
        desc: 'Direct routes connecting all major global trade hubs.'
      },
      {
        icon: <ShieldCheck size={40} />,
        title: 'CUSTOMS EXPERTISE',
        desc: 'Seamless coordination and clearance across international borders.'
      },
      {
        icon: <BarChart3 size={40} />,
        title: 'COST EFFICIENCY',
        desc: 'Highly competitive rates maximizing your supply chain budget.'
      }
    ]
  },
  'ground-shipping': {
    title: 'GROUND SHIPPING',
    heroImage: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop',
    contentImage: 'https://images.unsplash.com/photo-1542296332-2e4473faf563?q=80&w=1000&auto=format&fit=crop',
    mainHeading: 'Reliable Ground Transportation Solutions',
    description: [
      'Power your domestic transportation with our extensive road networks. From long-haul trucking across borders to regional delivery and last-mile transportation, we ensure your cargo arrives safely.',
      'We offer both full truckload and less-than-truckload options, supporting scheduled deliveries with professional fleet management and real-time tracking.'
    ],
    features: [
      'Reliable road transportation',
      'Flexible delivery options',
      'Real-time tracking',
      'Professional fleet management',
      'Nationwide coverage'
    ],
    whyChooseIcons: [
      {
        icon: <Truck size={40} />,
        title: 'FLEET CAPACITY',
        desc: 'A modern, diverse fleet equipped for any cargo requirement.'
      },
      {
        icon: <Clock size={40} />,
        title: 'SCHEDULED DELIVERY',
        desc: 'Precise delivery windows to keep your supply chain synchronized.'
      },
      {
        icon: <ShieldCheck size={40} />,
        title: 'SAFE TRANSIT',
        desc: 'Rigorous safety protocols ensuring damage-free transportation.'
      },
      {
        icon: <MapPin size={40} />,
        title: 'LAST-MILE EXPERTISE',
        desc: 'Dedicated final mile solutions for guaranteed customer satisfaction.'
      }
    ]
  },
  'warehousing': {
    title: 'WAREHOUSING',
    heroImage: 'https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=2070&auto=format&fit=crop',
    contentImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1000&auto=format&fit=crop',
    mainHeading: 'Smart & Secure Warehousing Solutions',
    description: [
      'Optimize your supply chain coordination with our modern warehouse facilities. We provide comprehensive inventory management, active distribution, and rapid order fulfillment.',
      'Our dedicated teams handle everything from loading/unloading and packaging to complex storage management, ensuring your goods flow seamlessly to the market.'
    ],
    features: [
      'Secure warehouse facilities',
      'Inventory management',
      'Fast order fulfillment',
      'Distribution support',
      'Flexible storage capacity'
    ],
    whyChooseIcons: [
      {
        icon: <Warehouse size={40} />,
        title: 'MODERN FACILITIES',
        desc: 'State-of-the-art infrastructure designed for operational efficiency.'
      },
      {
        icon: <Zap size={40} />,
        title: 'RAPID FULFILLMENT',
        desc: 'Streamlined order processing to accelerate your delivery times.'
      },
      {
        icon: <ShieldCheck size={40} />,
        title: '24/7 SECURITY',
        desc: 'Comprehensive surveillance and access control protocols.'
      },
      {
        icon: <BarChart3 size={40} />,
        title: 'INVENTORY VISIBILITY',
        desc: 'Advanced systems providing real-time stock and order data.'
      }
    ]
  },
  'storage': {
    title: 'STORAGE',
    heroImage: 'https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=2070&auto=format&fit=crop',
    contentImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1000&auto=format&fit=crop',
    mainHeading: 'Secure Storage for Your Cargo',
    description: [
      'Whether you require short-term storage or long-term inventory holding, our secure facilities are equipped to protect your commercial cargo.',
      'We offer flexible storage capacity and climate-controlled environments where applicable, ensuring easy access and distribution whenever you need your assets.'
    ],
    features: [
      'Secure storage facilities',
      'Flexible storage options',
      'Inventory protection',
      'Easy access',
      'Reliable cargo management'
    ],
    whyChooseIcons: [
      {
        icon: <Lock size={40} />,
        title: 'MAXIMUM SECURITY',
        desc: 'Protected environments ensuring the absolute safety of your assets.'
      },
      {
        icon: <Package size={40} />,
        title: 'FLEXIBLE CAPACITY',
        desc: 'Scalable space that grows or shrinks with your seasonal demands.'
      },
      {
        icon: <Zap size={40} />,
        title: 'EASY ACCESS',
        desc: 'Streamlined retrieval processes when you need your cargo fast.'
      },
      {
        icon: <ShieldCheck size={40} />,
        title: 'CLIMATE CONTROL',
        desc: 'Specialized environments for sensitive and perishable goods.'
      }
    ]
  }
};

export default servicesData;
