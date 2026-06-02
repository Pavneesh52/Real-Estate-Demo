import { ExternalLink } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "Lumina Residences",
      category: "Real Estate",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop",
    },
    {
      title: "The Vertex",
      category: "Commercial",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2000&auto=format&fit=crop",
    },
    {
      title: "Oasis Villas",
      category: "Luxury",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop",
    },
    {
      title: "Eco Towers",
      category: "Sustainable",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
    },
  ];

  return (
    <section className="relative z-10 bg-[#121212] py-32 px-4 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-4xl md:text-5xl font-bold mb-16 text-white tracking-tight">
          Selected Works
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, idx) => (
            <div 
              key={idx} 
              className="group relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 p-4 transition-all duration-500 hover:bg-white/10 hover:border-white/20 hover:shadow-[0_0_40px_rgba(255,255,255,0.05)] backdrop-blur-md cursor-pointer"
            >
              <div className="relative h-80 md:h-[400px] w-full overflow-hidden rounded-xl">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url(${project.image})` }}
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
              </div>
              
              <div className="mt-6 flex items-center justify-between">
                <div>
                  <p className="text-neutral-400 text-sm font-medium uppercase tracking-wider mb-1">
                    {project.category}
                  </p>
                  <h4 className="text-2xl font-semibold text-white">
                    {project.title}
                  </h4>
                </div>
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center border border-white/5 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-[-10px] group-hover:translate-x-0">
                  <ExternalLink className="text-white w-5 h-5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
