// src/_data/journeys.ts

export type JourneyCategory = {
  name: string;
  description?: string;
  imageUrl: string;
  link: string;
};

export type Journey = {
  slug: string;
  title: string;
  welcomeMessage: string;
  categories: JourneyCategory[];
};

export const journeysData: Journey[] = [
  {
    slug: 'radiant-look',
    title: 'جناح الإطلالة المتألقة',
    welcomeMessage: 'سواء كنتِ تستعدين ليومكِ الكبير، أو تبحثين عن لمسة جمال تكمّل سحرك، فقد وصلتِ للمكان الصحيح.',
    categories: [
      {
        name: 'تصفحي قسم العرايس',
        imageUrl: '/images/product-1.png', // Placeholder image
        link: '/shop/bridal-section' // TODO: Update with correct slug later
      },
      {
        name: 'اكتشفي الميكب والعطور',
        imageUrl: '/images/product-2.png', // Placeholder image
        link: '/shop/makeup-perfumes' // TODO: Update with correct slug later
      }
    ]
  },
  {
    slug: 'unified-skin',
    title: 'جناح البشرة الموحدة',
    welcomeMessage: 'هنا تبدأ رحلتكِ نحو بشرة صافية، مشرقة، وموحدة اللون. اختاري ما يناسبكِ.',
    categories: [
      {
        name: 'تفتيح وعناية بالبكيني',
        imageUrl: '/images/product-1.png', // Placeholder image
        link: '/shop/bikini-care'
      },
      {
        name: 'هالات سوداء وتصبغات',
        imageUrl: '/images/product-3.png', // Placeholder image
        link: '/shop/dark-circles' // TODO: Update with correct slug later
      },
    ]
  },
  // We can add the other journeys here later following the same structure
];