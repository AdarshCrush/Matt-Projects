import HeroCarousel from '../HeroCarousel';
import ImageGallery from '../Imagegallery';
import ConveyorBeltImagesBar from '../ScrollingMarquee';
import QRCodesRow from '../Giftpage';
import AnimatedTopics from '../RowSection';
import Hero from '../Design';
import AboutSection from '../FeaturedCategories';
import TestimonialsComponent from '../Customers';
import ProjectPortfolio from '../NewArrivals';
 import VidyardHeroSection from '../DetailedPage';
 import ProductPurchasePage from '../productpurchase';
 import WhyChooseUs from '../WhyChooseUs';
 import TopicDetails from '../TopicDetails';
 
  
export default function Home() {
  return (
    <main className="max-w-full mx-auto bg-(rgb(34, 47, 51))">
       <HeroCarousel />
      <ConveyorBeltImagesBar />
      <Hero />
      <QRCodesRow />
       <ImageGallery />
      <TestimonialsComponent/>
      <AboutSection />
         <AnimatedTopics />
           {/* <VidyardHeroSection /> ---project show case */}
        {/* <ProjectPortfolio /> ---searching component */}
        {/* <WhyChooseUs /> */}
        
     {/* <Footer /> */}
     </main>
  );
}