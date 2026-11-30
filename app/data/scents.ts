import cafeImg from '~/assets/images/crop/cafe.jpg'
import cottonImg from '~/assets/images/crop/cotton.jpg'
import fruityImg from '~/assets/images/crop/frutty.jpg'
import mahanakornImg from '~/assets/images/crop/mhanakon.jpg'
import vanillaImg from '~/assets/images/crop/vanila.jpg'

import cafeCap from '~/assets/images/gallery/cafe-cap.jpg'
import cafeDetail from '~/assets/images/gallery/cafe-detail.jpg'
import cottonCap from '~/assets/images/gallery/cotton-cap.jpg'
import cottonDetail from '~/assets/images/gallery/cotton-detail.jpg'
import fruityCap from '~/assets/images/gallery/fruity-cap.jpg'
import fruityDetail from '~/assets/images/gallery/fruity-detail.jpg'
import mahanakornCap from '~/assets/images/gallery/mahanakorn-cap.jpg'
import mahanakornDetail from '~/assets/images/gallery/mahanakorn-detail.jpg'
import vanillaCap from '~/assets/images/gallery/vanilla-cap.jpg'
import vanillaDetail from '~/assets/images/gallery/vanilla-detail.jpg'

import type { ScentId } from '../../shared/scent-ids'

export interface GalleryImage {
  image: string
  label: string
}

export interface Scent {
  id: ScentId
  name: string
  nameTh: string
  color: string
  mood: string
  descriptor: string
  descriptorTh: string
  story: string
  storyTh: string
  image: string
  /** Direct Shopee product link; falls back to the shop page when omitted. */
  shopUrl?: string
  gallery: [GalleryImage, GalleryImage, GalleryImage]
  notes: {
    top: string[]
    heart: string[]
    base: string[]
  }
}

export const scents: Scent[] = [
  {
    id: 'cafe',
    name: 'Café Noir',
    nameTh: 'คาเฟ่ นัวร์',
    color: 'var(--scent-cafe)',
    mood: 'Warm · Rich · Indulgent',
    descriptor: 'Warm, rich and indulgent — like the first sip of the morning.',
    descriptorTh: 'หอมกาแฟเข้มข้น อบอุ่นและน่าหลงใหล เหมือนจิบกาแฟยามเช้า',
    story:
      'Espresso and orange blossom open the bottle, settling into a heart of vanilla and jasmine before resting on cedarwood and amber. A quiet café, wherever you park.',
    storyTh:
      'กลิ่นกาแฟหอมเข้มข้นเหมือนอยู่ในคาเฟ่ ผสานกับกลิ่นวานิลลาอุ่น ๆ แทรกความหอมของดอกมะลิและออเรนจ์บลอสซัม ก่อนทิ้งท้ายด้วยกลิ่นไม้ที่นุ่มลึก ให้บรรยากาศอบอุ่น หรู และน่าค้นหา',
    image: cafeImg,
    gallery: [
      { image: cafeImg, label: 'The full bottle, styled' },
      { image: cafeCap, label: 'Braided wood cap, up close' },
      { image: cafeDetail, label: 'Coffee bean and vanilla pod' }
    ],
    notes: {
      top: ['Coffee', 'Orange Blossom', 'Orange'],
      heart: ['Vanilla', 'Jasmine', 'Tonka Bean'],
      base: ['Woody Notes', 'Amber', 'Cedarwood']
    }
  },
  {
    id: 'cotton',
    name: 'Cotton Baby',
    nameTh: 'คอตตอน เบบี้',
    color: 'var(--scent-cotton)',
    mood: 'Soft · Clean · Tender',
    descriptor: 'Soft, clean and tender, like fresh linen in morning light.',
    descriptorTh: 'หอมสะอาด อ่อนโยน อบอุ่นดุจผ้าเด็กแรกซัก',
    story:
      'Clean aldehydes and bergamot open into iris and lavender, finished with musk and soft powder — the feeling of fresh linen catching the morning air.',
    storyTh:
      'กลิ่นหอมที่ให้ความรู้สึกสะอาด อ่อนโยน และบริสุทธิ์เหมือนกลิ่นผ้าเด็ก เหมาะสำหรับใช้ในรถยนต์เพื่อให้บรรยากาศหอมอุ่น ปลอดโปร่ง และผ่อนคลาย',
    image: cottonImg,
    gallery: [
      { image: cottonImg, label: 'The full bottle, styled' },
      { image: cottonCap, label: 'Braided wood cap, up close' },
      { image: cottonDetail, label: 'Raw cotton bolls' }
    ],
    notes: {
      top: ['Aldehyde', 'Bergamot', 'Cotton'],
      heart: ['Iris', 'Mimosa', 'Lavender'],
      base: ['Musk', 'Powdery Notes', 'Tonka Bean']
    }
  },
  {
    id: 'fruity',
    name: 'Fruity',
    nameTh: 'ฟรุตตี้',
    color: 'var(--scent-fruity)',
    mood: 'Bright · Juicy · Uplifting',
    descriptor: 'Bright and juicy, a burst of orchard fruit for every drive.',
    descriptorTh: 'หอมหวานสดชื่น ซ่อนเปรี้ยวจากผลไม้รวม สดใสทุกการเดินทาง',
    story:
      'An orchard basket of apple, peach and pineapple opens bright and bold, resting on soft amber and sandalwood so the sweetness never feels heavy.',
    storyTh:
      'กลิ่นหอมหวานซ่อนเปรี้ยวจากผลไม้หลากชนิด ผสมผสานกันอย่างลงตัว ให้ความรู้สึกสดชื่น เหมาะสำหรับคนที่ต้องการความสดชื่นระหว่างขับรถ',
    image: fruityImg,
    gallery: [
      { image: fruityImg, label: 'The full bottle, styled' },
      { image: fruityCap, label: 'Braided wood cap, up close' },
      { image: fruityDetail, label: 'Orchard fruit basket' }
    ],
    notes: {
      top: ['Bergamot', 'Apple', 'Peach'],
      heart: ['Pineapple', 'Strawberry', 'Grapefruit'],
      base: ['White Musk', 'Soft Amber', 'Sandalwood']
    }
  },
  {
    id: 'mahanakorn',
    name: 'Mahanakorn',
    nameTh: 'มหานคร',
    color: 'var(--scent-mahanakorn)',
    mood: 'Crisp · Urban · Alive',
    descriptor: 'Crisp and alive — the energy of the city skyline at dawn.',
    descriptorTh: 'สดชื่นมีพลัง กลิ่นอายเมืองหลวงยามรุ่งอรุณ',
    story:
      'Named for the city that never sleeps. Peppermint and citrus give way to marine air and lavender, finished with warm woods — the scent of skyline drives at dawn.',
    storyTh:
      'กลิ่นสดชื่นมีพลังแบบเมืองหลวง ท็อปโน้ตเป็นเปปเปอร์มินต์ให้ความรู้สึกเย็นสดชื่น และเบสโน้ตด้วยกลิ่นไม้ ให้ความรู้สึกทรงคุณค่า ติดทนนาน',
    image: mahanakornImg,
    gallery: [
      { image: mahanakornImg, label: 'The full bottle, styled' },
      { image: mahanakornCap, label: 'Braided wood cap, up close' },
      { image: mahanakornDetail, label: 'Fresh mint against the skyline' }
    ],
    notes: {
      top: ['Peppermint', 'Lemon', 'Lime'],
      heart: ['Lavender', 'Geranium', 'Marine Notes'],
      base: ['Woody Notes', 'Amber', 'Musk']
    }
  },
  {
    id: 'vanilla',
    name: 'Vanilla',
    nameTh: 'วานิลลา',
    color: 'var(--scent-vanilla)',
    mood: 'Sweet · Cozy · Timeless',
    descriptor: 'Sweet, cozy and timeless, a familiar comfort on any road.',
    descriptorTh: 'หอมหวาน อบอุ่น ผ่อนคลาย เหมือนความสบายใจที่คุ้นเคย',
    story:
      'Coconut and buttery warmth melt into vanilla and tonka bean, finished with caramel and amber — a familiar comfort in every seat of the car.',
    storyTh:
      'กลิ่นที่ให้ความอบอุ่น ผ่อนคลาย และหอมหวาน ช่วยสร้างบรรยากาศที่สบายและผ่อนคลายในรถยนต์ เหมาะสำหรับคนที่ชื่นชอบความละมุนและต้องการบรรยากาศที่สงบ',
    image: vanillaImg,
    gallery: [
      { image: vanillaImg, label: 'The full bottle, styled' },
      { image: vanillaCap, label: 'Braided wood cap, up close' },
      { image: vanillaDetail, label: 'Vanilla orchid and pod' }
    ],
    notes: {
      top: ['Coconut', 'Butter', 'Bergamot'],
      heart: ['Vanilla', 'Tonka Bean', 'Jasmine'],
      base: ['Amber', 'Caramel', 'Musk']
    }
  }
]
