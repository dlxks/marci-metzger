const Map = () => {
  return (
    <section className="px-6 py-16 -mt-40 lg:-mt-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8 py-16">
        <h1 className="text-center text-4xl mb-16 font-bold text-slate-900">
          You Can Find Us Here!
        </h1>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3220.272515167509!2d-115.95782812375164!3d36.1842537021773!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c6398c31855555%3A0xca2c250302350734!2s3190%20NV-160%20Suite%20F%2C%20Pahrump%2C%20NV%2089048%2C%20USA!5e0!3m2!1sen!2sph!4v1755181795835!5m2!1sen!2sph"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-[500px] w-full shadow-2xl shadow-slate-500"
        ></iframe>
      </div>
    </section>
  );
};

export default Map;
