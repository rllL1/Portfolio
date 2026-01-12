import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-white text-gray-900">
      {/* Animated background overlay */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        {/* Subtle geometric patterns */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `radial-gradient(circle at 25px 25px, #dc2626 2%, transparent 0%), radial-gradient(circle at 75px 75px, #dc2626 2%, transparent 0%)`,
          backgroundSize: '100px 100px'
        }} />
        
        {/* Floating red accent orbs */}
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-red-500/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-red-600/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-1/3 right-1/3 w-80 h-80 bg-red-400/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '3s' }} />
        
        {/* Gradient overlays for depth */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-200 to-transparent" />
      </div>
      
      <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <Resume />
      <Contact />
      <Footer />
      <ChatBot />
    </div>
  );
}
