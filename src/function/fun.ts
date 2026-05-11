export interface SlideData {
  id: number;
  content: string;
  className: string;
  imageUrl?: string;
  h5first?: string;
  h1first?: string;
  linkto?: string;
  button1?: string;
  button2?: string
}

export const slides: SlideData[] = [
  { id: 1, content: "Картина 1", className: "slide-1", imageUrl: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Card-Model-3-Desktop-US_PR_MX.jpg", h5first: "Sport Sedan",  h1first: 'Model 3', linkto: 'Lease From $299/mo', button1: 'Order Now', button2: 'Learn More' },
  { id: 2, content: "Картина 2", className: "slide-2", imageUrl: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Vehicle-Card-Model-Y-Desktop-US-Snow.jpg", h5first: "Midsize SUV",  h1first: 'Model Y', linkto: 'Lease From $459/mo', button1: 'Order Now', button2: 'Learn More' },
  { id: 3, content: "Картина 3", className: "slide-3", imageUrl: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Card-Cybertruck-Desktop-US_PR_MX.jpg", h5first: "Utility Truck",  h1first: 'Cybertruck', linkto: 'Lease From $849/mo', button1: 'Order Now', button2: 'Learn More' },
  { id: 4, content: "Картина 4", className: "slide-4", imageUrl: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Card-Model-S-Desktop-US-v3.jpg", h5first: "Luxury Sedan", h1first: "Model S" , button1: 'Order Now', button2: 'Learn More' },
  { id: 5, content: "Картина 5", className: "slide-5", imageUrl: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Card-Model-X-Desktop-US_PR_MX.jpg", h5first: "Luxury SUV", h1first: "Model X", button1: 'Order Now', button2: 'Learn More' },
];

export const calculateOffset = (
    currentIndex: number, 
    slideWidthPercent: number = 90, 
    centerOffset: number = 5
): number => {
    return -(currentIndex * slideWidthPercent) + centerOffset;
}

// логика перехода на слейдуший  слайд
export const getNextIndex = (currentIndex: number, totalSlides: number): number => {
    return currentIndex === totalSlides - 1? 0 : currentIndex + 1;
}

// логика перехода на предыдущий слайд
export const getPrevIndex = (currentIndex: number, totalSlides: number): number => {
    return currentIndex === 0? totalSlides - 1 : currentIndex -1
}

// export const getSlide = (index: number, currentIndex: number): number => {
//     return index === currentIndex? 1 : 0;
// }