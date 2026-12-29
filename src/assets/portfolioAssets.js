import profilePhoto from '../../afsa.jpg';
import jewelleryHome from '../../photos/purple/image1.png';
import jewelleryCollection from '../../photos/purple/image2.png';
import jewelleryProduct from '../../photos/purple/image3.png';
import furnitureHome from '../../photos/Ecommerce/image1.png';
import furniturePromotion from '../../photos/Ecommerce/image2.png';
import portfolioHome from '../../photos/portfolio/image1.png';
import portfolioGallery from '../../photos/portfolio/image2.png';
 
 

export { profilePhoto };

export const projects = [
    {
        id: 'jewellery-store',
        title: 'Jewellery E-commerce Store',
        description: 'A polished online storefront for browsing jewellery collections and discovering featured pieces.',
        galleryLabel: 'Jewellery store screenshots',
        images: [
            { src: jewelleryHome, alt: 'Jewellery store homepage preview' },
            { src: jewelleryCollection, alt: 'Jewellery store collection page preview' },
            { src: jewelleryProduct, alt: 'Jewellery store product page preview' },
        ],
        technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Express', 'MongoDB'],
        demoUrl: 'https://ecommerce-website-5jjj.vercel.app',
    },
    {
        id: 'furniture-store',
        title: 'Furniture Store Website',
        description: 'A furniture shopping experience showcasing home collections, product categories, and seasonal offers.',
        galleryLabel: 'Furniture store screenshots',
        images: [
            { src: furnitureHome, alt: 'Furniture store homepage preview' },
            { src: furniturePromotion, alt: 'Furniture store navigation and promotion preview' },
        ],
        technologies: ['HTML', 'CSS', 'JavaScript'],
        demoUrl: 'https://afsathjamal01-svg.github.io/Furniture-website/',
    },
    {
        id: 'creative-portfolio',
        title: 'Creative Portfolio Website',
        description: 'A dark, editorial portfolio presenting creative work through a distinctive homepage and project gallery.',
        galleryLabel: 'Portfolio website screenshots',
        images: [
            { src: portfolioHome, alt: 'Portfolio website homepage preview' },
            { src: portfolioGallery, alt: 'Portfolio website work gallery preview' },
        ],
        technologies: ['HTML', 'CSS', 'JavaScript'],
        demoUrl: 'https://anascine.github.io/anascine/',
    },
     
    
    
];
