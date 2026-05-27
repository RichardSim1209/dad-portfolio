function Hero() {
  return (
    <section
      className="h-screen bg-cover bg-center flex items-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1974&auto=format&fit=crop')",
      }}
    >
      <div className="bg-black/60 w-full h-full flex items-center">
        <div className="text-white px-6 md:px-1  0 max-w-3xl">
          <h1 className="text-2xl md:text-3xl font-bold leading-tight mb-6">ADVANCED SOLAR <br />SOLUTION ENTERPRISES</h1>

          <p className="text-yellow-400 text-2xl italic mb-6">
            Let There Be Light
          </p>

          <p className="text-lg mb-8">
            Professional Solar Installation, Inverter Setup, Surveillance
            Systems & Electrical Solutions.
          </p>

          <div className="flex gap-4">
            <button className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:scale-105 transition">
              Get Started
            </button>

            <button className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-black transition">
              View Projects
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
