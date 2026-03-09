export default function TrustedBy() {
    const microsoftServices = [
      "Azure OpenAI",
      "Azure Cosmos DB",
      "Azure App Service",
      "Microsoft Azure",
      "Azure AI Services",
      "Azure Blob Storage",
      "Azure API Management",
      "Microsoft Entra ID",
    ];

    const travelPartners = [
      "MakeMyTrip",
      "Booking.com",
      "OYO",
      "Airbnb",
      "Expedia",
      "TripAdvisor",
    ];
  
    return (
      <section className="bg-black text-white py-20 overflow-hidden">
  
        {/* Microsoft Azure Badge */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 bg-neutral-900 border border-neutral-700 rounded-full px-6 py-2 mb-6">
            <span className="text-[#0078D4] font-bold text-sm tracking-widest uppercase">⚡ Powered by Microsoft Azure</span>
          </div>
          <p className="text-gray-400 text-lg">
            Built on enterprise-grade Microsoft cloud infrastructure
          </p>
        </div>

        {/* Azure Services Marquee */}
        <div className="relative w-full overflow-hidden mb-6">
          <div className="absolute left-0 top-0 h-full w-32 bg-gradient-to-r from-black to-transparent z-10" />
          <div className="absolute right-0 top-0 h-full w-32 bg-gradient-to-l from-black to-transparent z-10" />
          <div className="flex gap-12 animate-marquee whitespace-nowrap hover:[animation-play-state:paused]">
            {[...microsoftServices, ...microsoftServices].map((service, index) => (
              <div
                key={index}
                className="text-xl font-semibold text-[#0078D4] hover:text-white transition border border-[#0078D4]/30 rounded-full px-5 py-2"
              >
                {service}
              </div>
            ))}
          </div>
        </div>

        {/* Travel Partners */}
        <div className="text-center mt-14 mb-6">
          <p className="text-gray-500 text-sm uppercase tracking-widest">Travel partners</p>
        </div>
        <div className="relative w-full overflow-hidden">
          <div className="absolute left-0 top-0 h-full w-32 bg-gradient-to-r from-black to-transparent z-10" />
          <div className="absolute right-0 top-0 h-full w-32 bg-gradient-to-l from-black to-transparent z-10" />
          <div className="flex gap-20 animate-marquee whitespace-nowrap hover:[animation-play-state:paused]">
            {[...travelPartners, ...travelPartners].map((company, index) => (
              <div
                key={index}
                className="text-2xl font-semibold text-gray-500 hover:text-white transition"
              >
                {company}
              </div>
            ))}
          </div>
        </div>
  
      </section>
    );
  }