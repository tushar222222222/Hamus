export default function WhyUs() {
  const features = [
    {
      title: "Expert Guidance",
      description:
        "Our experienced consultants provide personalized advice to help you choose the right education and migration pathway."
    },
    {
      title: "Trusted Support",
      description:
        "We stand beside you throughout the entire journey, from application to visa processing and beyond."
    },
    {
      title: "Fast Processing",
      description:
        "Our efficient process helps minimize delays while ensuring every application is prepared with care."
    },
    {
      title: "Global Opportunities",
      description:
        "We work with leading universities and institutions across Australia and other international destinations."
    },
    {
      title: "Transparent Service",
      description:
        "No hidden charges, honest advice, and complete transparency at every step of your journey."
    },
    {
      title: "Student First",
      description:
        "Your goals and success are our highest priority. We build solutions around your individual needs."
    }
  ];

  return (
    <>
      <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-100">
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <h1 className="text-5xl font-bold text-gray-900">
            Why Choose <span className="text-blue-600">MyWebsite</span>
          </h1>

          <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-600">
            We believe every student deserves the best guidance and support.
            Our dedicated team helps turn your dreams of studying abroad into
            reality with professional advice and personalized services.
          </p>

          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-2 hover:shadow-2xl transition duration-300"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-blue-100 flex items-center justify-center text-3xl">
                  ⭐
                </div>

                <h3 className="mt-6 text-2xl font-semibold text-gray-800">
                  {feature.title}
                </h3>

                <p className="mt-4 text-gray-600 leading-7">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-20 bg-blue-600 rounded-3xl text-white py-14 px-8 shadow-xl">
            <h2 className="text-4xl font-bold">
              Your Success Is Our Mission
            </h2>

            <p className="mt-5 text-lg max-w-3xl mx-auto">
              From choosing the right university to securing your visa, we
              provide reliable guidance every step of the way. Let Hima Aus
              help you build a brighter future.
            </p>

            <button className="mt-8 bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition">
              Contact Us Today
            </button>
          </div>
        </div>
      </section>
    </>
  );
}