const Footer = () => {
  return (
    <footer className="w-full bg-gray-700  text-white mt-8  ">
      <div className="max-w-6xl mx-auto px-6 py-6 flex justify-center items-center gap-4">
        <p className="text-sm">
          © {new Date().getFullYear()}{' '}
          <span className="text-blue-400">MyApp</span>. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
