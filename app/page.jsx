// import Navbar from "./components/Navbar/Navbar";
// import AnnouncementBar from "./components/Announcement/AnnouncementBar";
// import UploadPage from "./components/SearchDesign/Upload/UploadPage";

// export default function Home() {
//   return (
//     <>
//       <Navbar/>    
//       <AnnouncementBar/>
//       <main className="min-h-screen bg-slate-50 px-4 py-12 sm:py-20">
//         <UploadPage />
//       </main>

//     </>
//   );
// }
import Navbar from "./components/Navbar/Navbar";
import AnnouncementBar from "./components/Announcement/AnnouncementBar";
import SearchSection from "./components/SearchDesign/SearchSection";
import VehicleShowCase from "./components/VehiclesShowCase/VehicleShowCase";
import WhyToChoose from "./components/WhytochooseV2V/WhyToChoose"
import CustomerStories from "./components/CustomerStories/CustomerStories";
import Footer from "./components/Footer/Footer";
export default function Home() {
    return (
        <>
            <Navbar />
            <AnnouncementBar />
            <SearchSection />
            <VehicleShowCase/>
            <WhyToChoose/>
            <CustomerStories />
            <Footer/>
        </>
    );
}