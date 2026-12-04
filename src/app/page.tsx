import Banner from "@/components/homepage/banner";


import { Newsletter } from "@/components/homepage/newsletter";
import UpcomingEventsPage from "./(events)/events/page";
import Feature from "@/components/homepage/Features";
import Galleryimage from "@/components/homepage/galleryimage";
import Footer from "@/components/homepage/Footer";





export default function Home() {
  return (
    <div>

      <Banner />
      <UpcomingEventsPage limit={6} />
      
       <Feature/>
      <Galleryimage/>
     
      <Newsletter />
      <Footer/>
    </div>
  );
}
