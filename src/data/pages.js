// Inline SVG cute fallback generator in case an external image is offline
export function makeCuteFallback(emoji = '🐱', bg = '#fde7ef') {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
    <rect width="400" height="400" fill="${bg}"/>
    <text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle" font-size="130">${emoji}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export const PAGES = [
  {
    id: 1,
    image: '/images/page01.jpg',
    fallback: makeCuteFallback('🐸', '#f5f0ea'),
    alt: 'Cute kitten wearing a green frog knitted hat',
    overlayText: 'Hello',
    overlayPosition: 'top',
    overlayClass:
      'font-serifcute text-[32px] sm:text-[38px] font-bold text-white meme-text-shadow tracking-wide',
  },
  {
    id: 2,
    image: '/images/page02.jpg',
    fallback: makeCuteFallback('🐱', '#efeae6'),
    alt: 'Fluffy cute white and grey cat close-up',
    overlayText: 'hi, cutie :)',
    overlayPosition: 'top',
    overlayClass:
      'font-cute text-[19px] sm:text-[22px] font-bold text-white meme-text-shadow',
  },
  {
    id: 3,
    image: 'https://media.tenor.com/arqlNu8gyJYAAAAe/cat-cat-jumping.png',
    fallback: makeCuteFallback('🐈', '#f8f6f4'),
    alt: 'Tiny kitten jumping joyfully on white bedsheets',
    overlayText: 'Hellooooo!!',
    overlayPosition: 'top-inner',
    overlayClass:
      'font-hand text-[32px] sm:text-[36px] font-bold text-[#2b2224] [text-shadow:0_1px_8px_rgba(255,255,255,0.95)]',
  },
  {
    id: 4,
    image: 'https://media.tenor.com/tvSEVSX3vjwAAAAM/twin-cat-paw.gif',
    fallback: makeCuteFallback('🐾', '#faebd7'),
    alt: 'Cute kitten holding paws up to its face',
    overlayText: 'Good Morning\nMeri Cutuuuu',
    overlayPosition: 'bottom',
    overlayClass:
      'font-serifcute italic text-[19px] sm:text-[22px] font-semibold text-white meme-text-shadow leading-tight',
  },
  {
    id: 5,
    image: 'https://media.tenor.com/JofDuQNoTMQAAAAe/cat-wake-up.png',
    fallback: makeCuteFallback('🎀', '#fce8f0'),
    alt: 'Cute cat waving paw to wake you up',
    overlayText: 'Wake up pookie',
    overlayPosition: 'bottom',
    overlayClass:
      'font-cute text-[18px] sm:text-[21px] font-bold text-white meme-text-outline',
  },
  {
    id: 6,
    image: '/images/page06.jpg',
    fallback: makeCuteFallback('🐹', '#fde8ef'),
    alt: 'Chubby white hamster with pink bow peeking over pink table',
    overlayText:
      'Good morning mere\ngolu molu rasmalai ke\ndabbe mere rasme dube\nhue biscuit... 💕',
    overlayPosition: 'bottom-tight',
    overlayClass:
      'font-cute text-[13px] sm:text-[14.5px] font-bold text-white meme-text-outline leading-[1.28]',
  },
  {
    id: 7,
    image: '/images/page07.jpg',
    fallback: makeCuteFallback('🐥', '#fdf3e7'),
    alt: 'Fluffy white kitten hugging a tiny yellow baby chick',
    overlayText: 'good morning my pookie\nwookie bear 🥺',
    overlayPosition: 'bottom',
    overlayClass:
      'font-cute text-[14.5px] sm:text-[16px] font-bold text-white meme-text-outline leading-snug',
  },
  {
    id: 8,
    image: '/images/page08.jpg',
    fallback: makeCuteFallback('🥺', '#2d2d30'),
    alt: 'Sad white kitten sitting on dark sofa missing you',
    overlayText:
      'i reallyyy wantt tooo\nhuggg you righttt\nnoww buttt you\'ree\nsoooooo\nfarrrrrrrrrrr',
    overlayPosition: 'bottom-tight',
    overlayClass:
      'font-cute text-[13px] sm:text-[14px] font-bold text-white meme-text-outline leading-[1.22]',
  },
  {
    id: 9,
    image: 'https://media.tenor.com/h7wPjGdxX1wAAAAM/cat-wait-waiting-cat.gif',
    fallback: makeCuteFallback('💗', '#fbe4ec'),
    alt: 'Cute cat waiting for hugs and love',
    overlayText: 'Me waiting for your\nhugs and love',
    overlayPosition: 'center',
    overlayClass:
      'font-cute text-[16px] sm:text-[18px] font-bold text-white meme-text-outline leading-snug',
  },
  {
    id: 10,
    headerText: "so here's a virtual hug <3",
    headerArrow: true,
    image: 'https://media.tenor.com/JIkfvtnBlCwAAAAe/penguin-hug.png',
    fallback: makeCuteFallback('🐧', '#e7f4fb'),
    alt: 'Fluffy baby penguin offering a warm virtual hug',
  },
  {
    id: 11,
    image: '/images/page11.jpg',
    fallback: makeCuteFallback('🐧', '#eef5f9'),
    alt: 'Fluffy baby penguin with wings spread wide',
    overlayText: 'i love you this much',
    overlayPosition: 'center',
    overlayClass:
      'font-cute text-[17px] sm:text-[19px] font-bold text-white meme-text-outline',
  },
  {
    id: 12,
    isCollage: true,
    centerImage: '/images/page12_center.jpg',
    centerFallback: makeCuteFallback('🐧💕🐧', '#f1f6f9'),
    alt: 'Two fluffy baby penguins wearing matching pink bows',
    surrounding: [
      {
        id: 'top-right',
        image: 'https://media.tenor.com/3OMzo-QSVqEAAAAM/baby-hug.gif',
        fallback: makeCuteFallback('🐼', '#f3f7f2'),
        alt: 'Two cute pandas hugging',
      },
      {
        id: 'mid-right',
        image:
          'https://images.unsplash.com/photo-1565353919366-554312dd0e86?auto=format&fit=crop&w=500&q=80',
        fallback: makeCuteFallback('🐶', '#fdf1e6'),
        alt: 'Two cute puppies together',
      },
      {
        id: 'bottom-right',
        image: 'https://media.tenor.com/iUW_D9KwljwAAAAe/hambun.png',
        fallback: makeCuteFallback('🐹', '#fef5e7'),
        alt: 'Two cute hamsters snuggling',
      },
      {
        id: 'bottom-left',
        image: '/images/page12_4.jpg',
        fallback: makeCuteFallback('🧡', '#faece2'),
        alt: 'Two ginger kittens cuddling in a cozy blanket',
      },
      {
        id: 'mid-left',
        image:
          'https://images.unsplash.com/photo-1662279059808-d4d280147af1?auto=format&fit=crop&w=500&q=80',
        fallback: makeCuteFallback('🐾', '#f9ece8'),
        alt: 'Two cute puppies cuddling',
      },
      {
        id: 'top-left',
        image: 'https://media.tenor.com/atfQigaaU4cAAAAM/sad-hamster-sad.gif',
        fallback: makeCuteFallback('🌸', '#fde9f1'),
        alt: 'Cute round hamsters with pink bows',
      },
    ],
  },
  {
    id: 13,
    image: 'https://media.tenor.com/3OJPeU3vz0YAAAAM/love-you-loving-cat.gif',
    fallback: makeCuteFallback('💖', '#fde7ef'),
    alt: 'Cute cat surrounded by floating pink hearts',
    overlayText:
      'GOOD MORNINGG\nI HOPE U SLEPT WELL 💕💗\nAND I HOPE HAVE A WONDERFUL DAY',
    overlayPosition: 'bottom-tight',
    overlayClass:
      'font-cute text-[11.5px] sm:text-[12.5px] font-extrabold text-white meme-text-outline leading-[1.3] tracking-tight uppercase',
  },
  {
    id: 14,
    headerText: 'Flowers for you <33',
    headerArrow: true,
    image: 'https://media.tenor.com/95SFijb2D1EAAAAj/pengu-penguin.gif',
    fallback: makeCuteFallback('🌷', '#ebf4fb'),
    alt: 'Cute fluffy penguin holding pink tulips',
  },
  {
    id: 15,
    image: 'https://media.tenor.com/hWqAaRJSbZgAAAAM/cat-knife.gif',
    fallback: makeCuteFallback('🔪🐱', '#f5ebe4'),
    alt: 'Funny cat holding a knife',
    overlayText: 'you are mine',
    overlayPosition: 'bottom',
    overlayClass:
      'font-cute text-[17px] sm:text-[19px] font-bold text-white meme-text-outline',
  },
  {
    id: 16,
    isFinal: true,
    image: 'https://media.tenor.com/VFOpYbkiwVwAAAAM/wink-cat-winking.gif',
    fallback: makeCuteFallback('😉✨', '#f6efe7'),
    alt: 'Adorable tabby kitten winking playfully',
  },
];
