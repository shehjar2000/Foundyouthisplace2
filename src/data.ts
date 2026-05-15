import { Destination, Category } from './types';

export const DESTINATIONS: Destination[] = [
  {
    id: 'sri-lanka',
    name: 'Sri Lanka',
    subtitle: 'The Emerald of the Indian Ocean',
    description: 'A land of sensory overload and quiet introspection. From the mist-covered peaks of the central highlands to the salt-sprayed ramparts of historic colonial ports.',
    heroImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJEwuL5vXmMbM5x47vyHG1dQp9nzKH3yHC-7pw3ViwlTBrVZm6RXllozdmC63yc9yerMVcA9rTGJC3S0lN5kVOvM_goO7uI1B5yApcmg4BXJxqfY_Ul2iATc-r6rOry2iYvaJD_bu11FNWwE36y7G-6OvIbrOsGuhipx5Oszz1RxKGPB6A0ZFweua86-P0g9CxFosRD4Ko-3oF0raYiN4tRND-rgtggFai3amBkKmwAwdqPpiGhmWXN3GoW-oG63eCN8WrJMtRYfQ',
    spots: [
      {
        id: 'tea-trails',
        name: 'Tea Trails Bungalow',
        description: 'Boutique & Heritage luxury in the lush tea highlands.',
        location: 'Hatton, Sri Lanka',
        hours: 'Seasonal',
        priceLevel: 'Premium',
        category: 'Stay',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDkcjxXyPPnhzDPkZLrQRoHJbSai3b08IglsjB9ciDorGjCLDMNTBkB0ya0OFSgulDZFiYl6JWOP7ciSsvcgeO0hsoS-05mPWH5HU-7KaDOfYXXx-by2Ogl60t0YwPtPDJOtqDUHZzhxeyudG8qjJZTfs3l-Ty3hdErdF7nuqIg0ewcA0_-SbgiH4bnWgZinHJMlMKK176rrFx2wTYe4VelAlyAK-SLdiysWcIYSgJ00IfX_k4T75nyhjea9CF7y0nol6j-usJbeMc',
        gallery: [],
        tags: ['Heritage', 'Boutique']
      },
      {
        id: 'ministry-of-crab',
        name: 'Ministry of Crab',
        description: 'Colombo\'s legendary culinary landmark for seafood lovers.',
        location: 'Colombo, Sri Lanka',
        hours: '12:00 PM - 10:30 PM',
        priceLevel: 'High',
        category: 'Eat',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBRps-dSEbReUGB-vmjSfxscpoeLkXT_suxBPhUohLjtVnoZel7q_W6PIl0Zivoct6tBT7KMv9vvMGde_uT21doRNa3N-9KuEi6CzMpmkznRksCLKRLOrcGiI0171t2Dtxnu4wFD9hoyQW2fCVB1tRIQgXHhJVkM8d9L8DH1RoRtOqnVEb5TImLK2Wvq3iDq2l2l8VjziTRZ0slB0qZoDfa86AU9F2ncktX7mq-kyfkBamgDc6r0mxVRxttn2XI37-xVMJcBrhx7g8',
        gallery: [],
        tags: ['Culinary', 'Landmark']
      }
    ]
  },
  {
    id: 'thailand',
    name: 'Thailand',
    subtitle: 'A Curated Escape',
    description: 'From the electric energy of Bangkok to the serene, sun-bleached shores of the south.',
    heroImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB_SfAuLLyATrI-ypr3SjY7ynNQNPeDPjTzSdCJSUOq9mOmWS6jnD0EHZMPRKNMxhbV0YCCG7JcH3Ll-RYYJmBEGPhiawm250XWLANqv1WXdP_bo1KBzo9YmqVFYsVrLen5vZZQSIxDOQpf30-HSrjcmjXzvUrNBa1h6yzAyMujduSJY5kH2C87PlRuCRChlbNNGW5EIHHmCjnXVGTOdQsYfstjoO3B1Gp4AGWBsNJnWP-aY7XRZCjGV7RpYv5mCzFVV0wNM1UnVeg',
    spots: [
      {
        id: 'tichuca',
        name: 'Tichuca Rooftop',
        description: 'Bangkok\'s iconic rooftop with legendary views.',
        location: 'Bangkok, Thailand',
        hours: '5:00 PM - 12:00 AM',
        priceLevel: 'Mid',
        category: 'Eat',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDVsCviyDHxeu1rdaganfFSTv19WxoACSrAWRv97Vsm1gBCfFMmfOcg3qTM3K5d2mUodXDY-tbipRmzTSEfyAft66cYiHT-h-J-9eKw6Je2GPIpzxI-5xAQLnnIsKOfdE3A66jbhrEiIAlogtFULHVqPc5YQ_WaLIxRdY5cUpRMolpd4-VLZEz2VfyfjAvisQXOUUBbQYiLFzaa4H6n11HfIl04RITTrYlO6emP3idl_Yj4U7czCrpegLMQQ_hLqyfQErdeFNuTC80',
        gallery: [],
        tags: ['Rooftop', 'Vibes']
      }
    ]
  },
  {
    id: 'goa',
    name: 'Goa',
    subtitle: 'Slowing Down in the Sunshine State',
    description: 'Refined escapes on India\'s southern coast.',
    heroImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNgZ1MWtbhorYhhT_rdZeLsj_MbOjaNQg0-DlMulMgjYpeDDFXjMk_yDOKLru4BqyA2yGmiaK_YJuvJsgbEyO6j34z-5C-NXr0fsqBzUNiJmKHZm6PP_ZJYrXWly0bZUZZnyU_3sVpD79nz5zefWGa7wQwuvJUrAHysnp8nXvvOU1INLOkyzJZR0T5yGmpUdXPqiQIPPbjSg6XAQyybeIoQ9YCBMBwh15QBm5s44_mMgMiMElFxq8tHVl3WWy7tX8enGfKsKVD-eg',
    spots: [
      {
        id: 'nomad-beach-club',
        name: 'Nomad Beach Club',
        description: 'Where luxury meets the shore, curated for the modern wanderer.',
        location: 'Ibiza, Spain', // Re-using data from Nomad mockup
        hours: '10:00 AM - 12:00 AM',
        priceLevel: 'Premium',
        category: 'Beach Club',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNgZ1MWtbhorYhhT_rdZeLsj_MbOjaNQg0-DlMulMgjYpeDDFXjMk_yDOKLru4BqyA2yGmiaK_YJuvJsgbEyO6j34z-5C-NXr0fsqBzUNiJmKHZm6PP_ZJYrXWly0bZUZZnyU_3sVpD79nz5zefWGa7wQwuvJUrAHysnp8nXvvOU1INLOkyzJZR0T5yGmpUdXPqiQIPPbjSg6XAQyybeIoQ9YCBMBwh15QBm5s44_mMgMiMElFxq8tHVl3WWy7tX8enGfKsKVD-eg',
        gallery: [
          'https://lh3.googleusercontent.com/aida-public/AB6AXuAdsGBN8GO-xw6z3680ew2GW8shX7iQa4IGqofbRnz_Fgt8cc3daeIcT-_cegJ-EyC4ye9Q88t0aYYphmXiIL20iL1Qyg210yavQZfYfhXk6YXkkKv_rDHVA6xXkxABPfEZ_URe9AR0Y4PgGiNtVZoCVwNOGbe9qxo6DMin9EjjG4iN3Zy3wPWKHLopDDgwAJNupWPgGw9a4lepufBFXiY2ZbaJEl67kOH9G2QjO9pDcGTjNRQx9gt24pL-1bnD_6EU_znIDDAXfG0',
           'https://lh3.googleusercontent.com/aida-public/AB6AXuAjgFthv9LcMZ6nXC014lapczzwF4R4WiuVbNTYlZwbeaVdphGAfAfR-Sj6EYxVrj2udtgo4elw1A8Rmz48DyvqtRwTfSY3tAqh0WBaZpZN6nwaiHLYTNxmsJCmb3OPog6Tlzo0aJusyxnIcXcdNcUI-R6ESC24lJhSnvfEAAnRg39fuBr2qg3fC0QD_WiB4ZQ_DX6G1-f_qCPPQFRs-DgSSKNAVTm1s_mrNzEUoZSjvYg6UkQsHOOXn2JeKP-03dlZWfhkIb7Ev5g'
        ],
        tags: ['Beach Access', 'Cocktails', 'Sunsets']
      }
    ]
  }
];

export const CATEGORIES: Category[] = [
  {
    id: 'coffee-edit',
    name: 'The Coffee Edit',
    description: 'Sun-drenched mornings and the scent of roasted beans.',
    heroImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDVsCviyDHxeu1rdaganfFSTv19WxoACSrAWRv97Vsm1gBCfFMmfOcg3qTM3K5d2mUodXDY-tbipRmzTSEfyAft66cYiHT-h-J-9eKw6Je2GPIpzxI-5xAQLnnIsKOfdE3A66jbhrEiIAlogtFULHVqPc5YQ_WaLIxRdY5cUpRMolpd4-VLZEz2VfyfjAvisQXOUUBbQYiLFzaa4H6n11HfIl04RITTrYlO6emP3idl_Yj4U7czCrpegLMQQ_hLqyfQErdeFNuTC80',
    spots: [
      { id: 'paris-coffee', name: 'The Paris Coffee House', description: 'A curated escape into the heart of neoclassical charm.' },
      { id: 'sage-garden', name: 'The Sage Garden', description: 'An organic sanctuary where the botanical world meets the culinary.' }
    ]
  }
];
