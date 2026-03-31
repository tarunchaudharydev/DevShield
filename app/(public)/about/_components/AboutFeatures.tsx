const features = [
  {
    title: "Real-Time Threat Detection",
    desc: "Identify vulnerabilities and suspicious activity instantly.",
  },
  {
    title: "Secure Development Tools",
    desc: "Integrate security directly into your development workflow.",
  },
  {
    title: "Performance Monitoring",
    desc: "Track and optimize your application's security performance.",
  },
  {
    title: "User-Friendly Dashboard",
    desc: "Manage everything with a clean and intuitive interface.",
  },
];

export default function AboutFeatures() {
  return (
    <section className="py-16 px-6">
      <h2 className="text-3xl font-semibold text-center mb-10">
        What DevShield Offers
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {features.map((feature, index) => (
          <div
            key={index}
            className="p-6 rounded-2xl shadow-sm border hover:shadow-md transition"
          >
            <h3 className="text-xl font-semibold mb-2">
              {feature.title}
            </h3>
            <p className="text-gray-500">{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}